import express from "express";
import {createServer} from "http";
import path from "path";
import {fileURLToPath} from "url";
import {z} from "zod";
const __dirname=path.dirname(fileURLToPath(import.meta.url));
const app=express();
app.disable("x-powered-by");
const preview=process.env.RAILWAY_ENVIRONMENT_NAME==="preview" || process.env.CONTACT_PREVIEW_MODE==="true";
app.get("/health",(_req,res)=>res.status(200).json({status:"ok"}));
app.use((_req,res,next)=>{if(preview)res.setHeader("X-Robots-Tag","noindex, nofollow");res.setHeader("X-Content-Type-Options","nosniff");next()});
app.get("/api/inquiry-status",(_req,res)=>{
 res.setHeader("Cache-Control","no-store");
 const configured=Boolean(process.env.GRAPH_TENANT_ID&&process.env.GRAPH_CLIENT_ID&&process.env.GRAPH_CLIENT_SECRET);
 res.json({status:preview?"preview":configured?"configured":"unavailable"});
});
const services:Record<string,string>={procurement:"Procurement & Sourcing","contracts-agencies":"Contracts & Agencies",hardware:"Hardware Trading",computers:"Computers & Components",networking:"Networking",surveillance:"Security & CCTV",software:"Software & Licensing"};
const schema=z.object({name:z.string().trim().min(1).max(100),email:z.string().trim().email().max(254),company:z.string().trim().max(150).optional().default(""),country:z.string().trim().max(100).optional().default(""),service:z.string().max(40).refine(v=>v===""||Object.hasOwn(services,v)),subject:z.string().trim().min(1).max(160).refine(v=>!/[\r\n]/.test(v)),message:z.string().trim().min(10).max(4000),website:z.string().max(200).optional().default("")});
const attempts=new Map<string,{count:number;until:number}>();
const WINDOW=10*60*1000;
setInterval(()=>{const now=Date.now();for(const [key,entry] of attempts)if(entry.until<now)attempts.delete(key)},WINDOW).unref();
app.set("trust proxy",1);
app.post("/api/inquiry",express.json({limit:"16kb"}),async(req,res)=>{
 res.setHeader("Cache-Control","no-store");
 const parsed=schema.safeParse(req.body);
 if(!parsed.success||parsed.data.website){res.status(400).json({message:"Please review the required fields and submit again."});return;}
 const key=req.ip||"unknown",now=Date.now();
 let entry=attempts.get(key);if(!entry||entry.until<now){entry={count:0,until:now+WINDOW};if(attempts.size>=10000){res.status(429).json({message:"Please try again later."});return;}attempts.set(key,entry)}
 if(++entry.count>5){res.status(429).json({message:"Too many inquiries. Please wait and try again later."});return;}
 if(preview){res.json({status:"preview"});return;}
 const tenant=process.env.GRAPH_TENANT_ID,client=process.env.GRAPH_CLIENT_ID,secret=process.env.GRAPH_CLIENT_SECRET;
 if(!tenant||!client||!secret){res.status(503).json({message:"The inquiry service is not available yet. Please try again later."});return;}
 const sender=process.env.GRAPH_SENDER||"info@rootae.com";
 const recipient=process.env.CONTACT_RECIPIENT||"info@rootae.com";
 const d=parsed.data;
 try{
 const tokenResponse=await fetch("https://login.microsoftonline.com/"+encodeURIComponent(tenant)+"/oauth2/v2.0/token",{method:"POST",headers:{"Content-Type":"application/x-www-form-urlencoded"},body:new URLSearchParams({client_id:client,client_secret:secret,scope:"https://graph.microsoft.com/.default",grant_type:"client_credentials"}),signal:AbortSignal.timeout(12000)});
 if(!tokenResponse.ok)throw new Error("Token request failed");
 const token=await tokenResponse.json() as {access_token?:string};if(!token.access_token)throw new Error("No token");
 const details=["Business inquiry from ROOT website","","Name: "+d.name,"Email: "+d.email,"Company: "+(d.company||"Not provided"),"Country / market: "+(d.country||"Not provided"),"Service: "+(services[d.service]||"General inquiry"),"Subject: "+d.subject,"","Requirements:",d.message].join("\n");
 const response=await fetch("https://graph.microsoft.com/v1.0/users/"+encodeURIComponent(sender)+"/sendMail",{method:"POST",headers:{"Content-Type":"application/json",Authorization:"Bearer "+token.access_token},body:JSON.stringify({message:{subject:"ROOT website inquiry: "+d.subject,body:{contentType:"Text",content:details},toRecipients:[{emailAddress:{address:recipient}}],replyTo:[{emailAddress:{address:d.email}}]},saveToSentItems:true}),signal:AbortSignal.timeout(12000)});
 if(response.status!==202)throw new Error("Mail request failed");res.json({status:"sent"});
 }catch{console.error("ROOT contact mail service unavailable");res.status(503).json({message:"Unable to submit your inquiry right now. Please try again later."});}
});
app.use("/api",(_req,res)=>res.status(404).json({message:"Not found"}));
const staticPath=process.env.NODE_ENV==="production"?path.resolve(__dirname,"public"):path.resolve(__dirname,"..","dist","public");
app.use(express.static(staticPath));
app.get("*",(_req,res)=>res.sendFile(path.join(staticPath,"index.html")));
const port=Number(process.env.PORT||3000);
createServer(app).listen(port,"0.0.0.0",()=>console.log("ROOT FZE listening on port "+port));
