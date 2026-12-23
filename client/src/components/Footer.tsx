import { Phone, Mail, MapPin } from "lucide-react";
import { company } from "@/lib/business";
import { Link } from "wouter";

export default function Footer() {
  return (
    <footer className="bg-secondary text-white py-12">
      <div className="container mx-auto px-4">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 mb-8">
          <div><h3 className="font-bold text-xl mb-2">ROOT FZE</h3><p className="text-white/90 leading-relaxed">International Trading & Commercial Services</p></div>
          <div className="flex items-start gap-3"><Phone className="w-6 h-6 mt-1 shrink-0 text-sky-200"/><div><h3 className="font-semibold mb-1">Phone</h3><a href={"tel:"+company.phone} className="text-white hover:underline">{company.phoneDisplay}</a></div></div>
          <div className="flex items-start gap-3"><Mail className="w-6 h-6 mt-1 shrink-0 text-sky-200"/><div><h3 className="font-semibold mb-1">Email</h3><a href={"mailto:"+company.email} className="text-white hover:underline">{company.email}</a></div></div>
          <div className="flex items-start gap-3"><MapPin className="w-6 h-6 mt-1 shrink-0 text-sky-200"/><div><h3 className="font-semibold mb-1">Address</h3><p>{company.address}</p><p>{company.city}</p></div></div>
        </div>
        <div className="border-t border-white/25 pt-7 flex flex-col sm:flex-row gap-3 justify-between items-center text-sm text-white">
          <p>© ROOT FZE. All rights reserved.</p>
          <nav className="flex flex-wrap gap-5"><Link href="/" className="hover:underline">Home</Link><Link href="/services" className="hover:underline">Services</Link><Link href="/contact" className="hover:underline">Contact</Link></nav>
        </div>
      </div>
    </footer>
  );
}
