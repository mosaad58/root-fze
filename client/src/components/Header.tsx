import { useState } from "react";
import { Menu, X, ArrowUpRight } from "lucide-react";
import { company } from "@/lib/business";
const nav = [["Home","/"],["About","/about"],["Services","/services"],["Trading & Sourcing","/procurement"],["Commercial Relationships","/contracts-agencies"],["Hardware","/hardware"],["Software","/software"]];
export default function Header() {
 const [open,setOpen]=useState(false);
 const path=window.location.pathname;
 return <header className="sticky top-0 z-50 bg-white border-b border-border shadow-sm">
  <div className="max-w-[1440px] mx-auto px-5 lg:px-8 flex items-center justify-between gap-5 h-20">
   <a href="/" aria-label="ROOT FZE home" className="shrink-0"><img src={company.logo} alt="ROOT FZE" className="h-[76px] w-[116px] object-contain"/></a>
   <nav className="hidden xl:flex items-center gap-5 text-sm font-semibold">{nav.map(([label,href])=><a key={href} href={href} aria-current={path===href?"page":undefined} className={path===href?"text-primary border-b-2 border-primary py-2":"text-slate-700 hover:text-primary py-2"}>{label}</a>)}</nav>
   <a href="/contact" className="hidden xl:inline-flex items-center gap-2 bg-primary text-white px-5 py-3 rounded-lg text-sm font-semibold hover:brightness-110">Business Inquiry <ArrowUpRight size={16}/></a>
   <button type="button" className="xl:hidden p-3 rounded-lg hover:bg-slate-100" onClick={()=>setOpen(!open)} aria-label={open?"Close menu":"Open menu"} aria-expanded={open}>{open?<X/>:<Menu/>}</button>
  </div>
  {open&&<nav className="xl:hidden border-t border-border px-5 py-4 grid sm:grid-cols-2 gap-2 bg-white max-h-[75vh] overflow-y-auto">{[...nav,["Computers & Components","/computers"],["Networking","/networking"],["Security & CCTV","/surveillance"],["Business Inquiry","/contact"]].map(([label,href])=><a key={href} href={href} className="block p-3 rounded-md hover:bg-slate-100 text-slate-800 font-semibold">{label}</a>)}</nav>}
 </header>;
}