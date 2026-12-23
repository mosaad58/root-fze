import { useState, type FormEvent } from "react";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import { company, services } from "@/lib/business";
import { Mail, Phone, MapPin, Globe, Copy, ArrowRight } from "lucide-react";

const fieldClass = "w-full px-4 py-3 border border-border rounded-lg focus:outline-none focus:ring-2 focus:ring-primary bg-background text-foreground";

export default function Contact() {
  const initialService = new URLSearchParams(window.location.search).get("service") || "";
  const [data, setData] = useState({name:"",email:"",phone:"",company:"",service:services.some(s=>s.id===initialService) ? initialService : "",subject:"",message:""});
  const [draft,setDraft] = useState<{subject:string;body:string} | null>(null);
  const [copied,setCopied] = useState(false);
  const set = (key: keyof typeof data, value: string) => {setData(prev=>({...prev,[key]:value}));setDraft(null);setCopied(false);};
  function prepare(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const service = services.find(s=>s.id===data.service)?.title || "General inquiry";
    setDraft({subject: data.subject.trim(), body: [
      "Hello ROOT FZE,","",data.message.trim(),"","Service: "+service,
      "Name: "+data.name,"Company: "+(data.company||"Not provided"),"Email: "+data.email,"Phone: "+data.phone,
    ].join("\n")});
    setCopied(false);
  }

  return <div className="min-h-screen flex flex-col bg-background">
    <Header />
    <main className="flex-1">
      <section className="bg-secondary text-white py-16 md:py-24">
        <div className="container mx-auto px-4">
          <h1 className="text-4xl md:text-6xl font-bold mb-4">Contact Us</h1>
          <p className="text-lg md:text-xl text-white/90 max-w-3xl">Tell us about your purchasing requirements, sourcing needs, commercial opportunities or agency inquiries.</p>
        </div>
      </section>
      <section className="py-12 md:py-20">
        <div className="container mx-auto px-4">
          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4 mb-10">
            <div className="bg-white border border-border rounded-xl p-6"><Phone size={25} className="text-primary mb-3"/><h2 className="font-semibold text-lg mb-2">Phone</h2><a href={"tel:"+company.phone} className="text-muted-foreground hover:underline">{company.phoneDisplay}</a></div>
            <div className="bg-white border border-border rounded-xl p-6"><Mail size={25} className="text-primary mb-3"/><h2 className="font-semibold text-lg mb-2">Email</h2><a href={"mailto:"+company.email} className="text-muted-foreground hover:underline break-words">{company.email}</a></div>
            <div className="bg-white border border-border rounded-xl p-6"><MapPin size={25} className="text-primary mb-3"/><h2 className="font-semibold text-lg mb-2">Address</h2><p className="text-muted-foreground">{company.address}<br/>{company.city}</p></div>
            <div className="bg-white border border-border rounded-xl p-6"><Globe size={25} className="text-primary mb-3"/><h2 className="font-semibold text-lg mb-2">Website</h2><p className="text-muted-foreground">{company.domain}</p></div>
          </div>
          <div className="max-w-3xl mx-auto bg-white rounded-xl border border-border p-6 md:p-10 shadow-sm">
            <h2 className="text-2xl md:text-3xl font-bold mb-3">Business Inquiry</h2>
            <p className="text-muted-foreground mb-7">Complete the form to prepare an email inquiry for ROOT FZE. You will send it from your own email app.</p>
            <form className="space-y-6" onSubmit={prepare}>
              <div className="grid md:grid-cols-2 gap-5">
                {[
                  ["name","Full Name","text",true],
                  ["email","Email Address","email",true],
                  ["phone","Phone Number","tel",true],
                  ["company","Company Name","text",false],
                ].map(([key,label,type,required]) => <div key={String(key)}>
                  <label htmlFor={String(key)} className="block font-medium text-sm mb-2">{String(label)}{required ? " *" : ""}</label>
                  <input id={String(key)} type={String(type)} required={Boolean(required)} className={fieldClass} value={data[key as keyof typeof data]} onChange={e=>set(key as keyof typeof data,e.target.value)} maxLength={200}/>
                </div>)}
              </div>
              <div className="grid md:grid-cols-2 gap-5">
                <div><label htmlFor="service" className="block font-medium text-sm mb-2">Service of Interest</label>
                  <select id="service" className={fieldClass} value={data.service} onChange={e=>set("service",e.target.value)}>
                    <option value="">General Inquiry</option>{services.map(s=><option key={s.id} value={s.id}>{s.title}</option>)}
                  </select>
                </div>
                <div><label htmlFor="subject" className="block font-medium text-sm mb-2">Subject *</label><input id="subject" className={fieldClass} value={data.subject} onChange={e=>set("subject",e.target.value)} required maxLength={160}/></div>
              </div>
              <div><label htmlFor="message" className="block font-medium text-sm mb-2">Requirements *</label><textarea id="message" className={fieldClass} required rows={6} maxLength={3000} placeholder="Product specifications, quantities, target markets or agency requirements..." value={data.message} onChange={e=>set("message",e.target.value)}/></div>
              <button type="submit" className="rounded-lg w-full bg-primary text-white font-semibold p-4 hover:brightness-110">Prepare Email Inquiry</button>
            </form>
            {draft && <div className="mt-7 p-5 bg-muted/30 rounded-lg border border-border" role="status">
              <h3 className="font-bold text-lg mb-2">Your inquiry is ready</h3>
              <p className="text-muted-foreground mb-4">Open your email app to review and send it to {company.email}. No message has been sent yet.</p>
              <div className="flex flex-wrap gap-3">
                <a href={"mailto:"+company.email+"?subject="+encodeURIComponent(draft.subject)+"&body="+encodeURIComponent(draft.body)} className="inline-flex gap-2 items-center bg-primary rounded-lg text-white font-semibold px-4 py-3">Open Email <ArrowRight size={17}/></a>
                <button type="button" className="inline-flex gap-2 items-center border border-border rounded-lg px-4 py-3 font-semibold" onClick={async()=>{try {await navigator.clipboard.writeText("To: "+company.email+"\nSubject: "+draft.subject+"\n\n"+draft.body);setCopied(true);}catch {setCopied(false);}}}><Copy size={17}/>{copied?"Copied":"Copy Inquiry"}</button>
              </div>
              <details className="mt-4"><summary className="cursor-pointer font-medium text-sm">View prepared message</summary><pre className="mt-3 whitespace-pre-wrap break-words text-sm text-foreground">{draft.body}</pre></details>
            </div>}
          </div>
        </div>
      </section>
    </main>
    <Footer />
  </div>;
}
