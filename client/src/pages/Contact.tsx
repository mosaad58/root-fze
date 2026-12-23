import {useState,useEffect,type FormEvent} from "react";
import {Layout,Hero} from "@/components/Sectors";
import {company,pages} from "@/lib/business";
import {Send,ShieldCheck,ClipboardList,Mail} from "lucide-react";
const field="block w-full rounded-lg border border-slate-300 bg-white px-4 py-3 text-slate-900 focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent";
const empty={name:"",email:"",company:"",country:"",service:"",subject:"",message:"",website:""};
export default function Contact(){
 const initial=new URLSearchParams(window.location.search).get("service")||"";
 const [data,setData]=useState({...empty,service:pages.some(p=>p.slug===initial)?initial:""});
 const [pending,setPending]=useState(false);
 const [availability,setAvailability]=useState<"loading"|"configured"|"preview"|"unavailable">("loading");
 useEffect(()=>{const controller=new AbortController();fetch("/api/inquiry-status",{signal:controller.signal,cache:"no-store"}).then(r=>{if(!r.ok)throw new Error("Status unavailable");return r.json()}).then(d=>setAvailability(d.status==="preview"||d.status==="configured"?d.status:"unavailable")).catch(()=>{if(!controller.signal.aborted)setAvailability("unavailable")});return()=>controller.abort()},[]);
 const enabled=availability!=="loading";
 const [result,setResult]=useState<{kind:"sent"|"preview"|"email"|"error";message:string}|null>(null);
 const set=(key:keyof typeof data,value:string)=>{setData(p=>({...p,[key]:value}));setResult(null)};
 const emailDraft=()=>{
 const service=pages.find(p=>p.slug===data.service)?.nav||"General inquiry";
 const subject="ROOT website inquiry: "+data.subject.trim().replace(/[\r\n]+/g," ");
 const body=["Business inquiry from ROOT website","","Name: "+data.name.trim(),"Email: "+data.email.trim(),"Company: "+(data.company.trim()||"Not provided"),"Country / market: "+(data.country.trim()||"Not provided"),"Service: "+service,"","Requirements:",data.message.trim()].join("\r\n");
 return "mailto:info@rootae.com?subject="+encodeURIComponent(subject)+"&body="+encodeURIComponent(body);
 };
 async function submit(e:FormEvent<HTMLFormElement>){e.preventDefault();if(pending||!enabled||data.website)return;setResult(null);
 if(availability==="unavailable"){
  setResult({kind:"email",message:"Your inquiry is ready in your email application. Review it and press Send to deliver it to ROOT FZE. No message has been sent by the website."});
  window.location.href=emailDraft();
  return;
 }
 setPending(true);try{
 const res=await fetch("/api/inquiry",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify(data)});
 const payload=await res.json();
 if(!res.ok)throw new Error(payload.message||"Unable to submit your inquiry.");
 if(payload.status==="preview"){setResult({kind:"preview",message:"Preview test successful. Your inquiry passed validation; no email was sent. Email delivery will be enabled after the Microsoft 365 connection is authorized."});}
 else if(payload.status==="sent"){setResult({kind:"sent",message:"Your inquiry has been accepted for email delivery. Thank you for contacting ROOT FZE."});setData({...empty});}
 else throw new Error("Unexpected response. Please try again.");
 }catch(e){setResult({kind:"error",message:e instanceof Error?e.message:"Unable to submit. Please try again."});}finally{setPending(false)}}
 return <Layout><Hero title="Business Inquiry" description="Tell us about your product requirements, trading inquiries or commercial opportunities. Our team will review your inquiry."/>
 <section className="bg-slate-50 py-12 md:py-20"><div className="container mx-auto px-5 grid lg:grid-cols-[0.7fr_1.3fr] gap-10 items-start">
 <aside className="space-y-6"><div className="bg-white border border-slate-200 rounded-xl p-7"><Mail size={28} className="text-primary mb-4"/><h2 className="font-bold text-xl mb-3">Contact ROOT FZE</h2><a className="text-primary font-semibold hover:underline break-all" href={"mailto:"+company.email}>{company.email}</a><p className="text-slate-600 mt-3">{company.address}<br/>{company.city}</p></div><div className="bg-white border border-slate-200 rounded-xl p-7"><ClipboardList size={28} className="text-primary mb-4"/><h2 className="font-bold text-xl mb-3">Help us understand your requirements</h2><p className="text-slate-600 leading-relaxed mb-4">Include the details that will help us evaluate your request:</p><ul className="list-disc pl-5 text-slate-700 space-y-2"><li>Product names, specifications or model numbers</li><li>Quantities and preferred brands</li><li>Target market and purchasing objectives</li><li>Relevant trading or distribution opportunity</li></ul></div><div className="bg-white border border-slate-200 rounded-xl p-7"><ShieldCheck size={28} className="text-primary mb-4"/><h2 className="font-bold text-xl mb-3">Your inquiry</h2><p className="text-slate-600 leading-relaxed">Use this form or email us directly. Your submitted details are used to evaluate and respond to your request. Please do not include passwords, payment details or other sensitive information.</p><a href="/privacy-policy" className="inline-block mt-3 text-primary font-semibold hover:underline">Privacy Policy</a></div></aside>
 <div className="bg-white border border-slate-200 rounded-xl shadow-sm p-6 md:p-9"><h2 className="font-bold text-3xl mb-3">Send your requirements</h2><p className="text-slate-600 mb-7">Fields marked with * are required.</p>{availability==="unavailable"&&<div role="status" className="mb-6 rounded-lg bg-blue-50 border border-blue-200 p-4 text-sm text-blue-900">Complete the form and continue to your email application. Review the prepared message and send it directly to ROOT FZE.</div>}{availability==="preview"&&<div role="status" className="mb-6 rounded-lg bg-blue-50 border border-blue-200 p-4 text-sm text-blue-900">Preview mode: submissions are not delivered by email.</div>}<form className="space-y-6" onSubmit={submit}>
 <div className="grid sm:grid-cols-2 gap-5">{([["name","Full name","text",true,100],["email","Business email","email",true,254],["company","Company name","text",false,150],["country","Country / market","text",false,100]] as const).map(([key,label,type,required,max])=><div key={key}><label htmlFor={key} className="block text-sm font-semibold text-slate-800 mb-2">{label}{required?" *":""}</label><input className={field} id={key} name={key} type={type} required={required} maxLength={max} value={data[key]} onChange={e=>set(key,e.target.value)}/></div>)}</div>
 <div><label htmlFor="service" className="block text-sm font-semibold text-slate-800 mb-2">Service of interest</label><select id="service" className={field} value={data.service} onChange={e=>set("service",e.target.value)}><option value="">General inquiry</option>{pages.map(p=><option key={p.slug} value={p.slug}>{p.nav}</option>)}</select></div>
 <div><label htmlFor="subject" className="block text-sm font-semibold text-slate-800 mb-2">Subject *</label><input className={field} id="subject" required maxLength={160} value={data.subject} onChange={e=>set("subject",e.target.value)}/></div>
 <div><label htmlFor="message" className="block text-sm font-semibold text-slate-800 mb-2">Requirements *</label><textarea className={field} id="message" required minLength={10} maxLength={4000} rows={7} value={data.message} placeholder="Describe the products, specifications, quantities or commercial opportunity..." onChange={e=>set("message",e.target.value)}/></div>
 <div className="absolute -left-[9999px]" aria-hidden="true"><label htmlFor="website">Leave this field empty</label><input id="website" name="website" tabIndex={-1} autoComplete="off" value={data.website} onChange={e=>set("website",e.target.value)}/></div>
 <button type="submit" disabled={pending||!enabled} className="w-full flex items-center justify-center gap-3 rounded-lg bg-primary text-white font-semibold py-4 hover:brightness-110 disabled:opacity-60"><Send size={18}/>{pending?"Submitting…":availability==="loading"?"Checking availability…":availability==="unavailable"?"Continue to Email":"Submit Inquiry"}</button>
 {result&&<div role="status" className={"border rounded-lg p-4 text-sm leading-relaxed "+(result.kind==="error"?"bg-red-50 border-red-200 text-red-800":result.kind==="preview"||result.kind==="email"?"bg-blue-50 border-blue-200 text-blue-900":"bg-green-50 border-green-200 text-green-900")}>{result.message}{result.kind==="email"&&<a href={emailDraft()} className="block mt-2 font-semibold underline">Open email again</a>}</div>}
 </form></div></div></section></Layout>
}