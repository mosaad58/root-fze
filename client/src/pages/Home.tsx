import { Link } from "wouter";
import { ArrowRight, ShoppingBag, ClipboardList, Search, Handshake, CheckCircle2 } from "lucide-react";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import { categories, services } from "@/lib/business";

const serviceIcons = [ShoppingBag, ClipboardList, Search, Handshake];

export default function Home() {
  return (
    <div className="min-h-screen flex flex-col bg-background">
      <Header />
      <main className="flex-1">
        <section className="relative isolate overflow-hidden bg-secondary text-white">
          <img src={categories[0].image} alt="" className="absolute inset-0 h-full w-full object-cover object-center" />
          <div className="absolute inset-0 bg-gradient-to-r from-slate-950/95 via-slate-950/80 to-slate-950/40" />
          <div className="relative container mx-auto px-4 py-24 md:py-32 lg:py-40">
            <div className="max-w-3xl">
              <p className="text-sm md:text-base tracking-widest uppercase font-semibold text-sky-200 mb-5">ROOT FZE · Dubai, UAE</p>
              <h1 className="text-4xl sm:text-5xl md:text-6xl font-bold text-white leading-tight mb-6">Global Trading.<br />Intelligent Procurement.</h1>
              <p className="text-lg md:text-xl leading-relaxed text-white/90 max-w-2xl mb-9">Connecting businesses with the right suppliers, products and commercial opportunities. Your partner for international trading, third-party purchasing, sourcing and commercial representation.</p>
              <div className="flex flex-wrap gap-4">
                <Link href="/contact" className="inline-flex justify-center items-center gap-2 rounded-lg bg-primary text-white px-7 py-4 font-semibold hover:brightness-110 transition">Discuss Your Requirements <ArrowRight size={19} /></Link>
                <Link href="/services" className="inline-flex justify-center items-center rounded-lg border border-white/70 text-white px-7 py-4 font-semibold hover:bg-white/10 transition">Explore Our Services</Link>
              </div>
            </div>
          </div>
        </section>
        <section className="py-16 md:py-20 bg-white">
          <div className="container mx-auto px-4 grid gap-8 md:grid-cols-[1fr_1.6fr] md:items-start">
            <h2 className="text-3xl md:text-4xl font-bold text-foreground">A commercial partner for your business</h2>
            <div className="space-y-4 text-lg leading-relaxed text-muted-foreground">
              <p>Based in the Jebel Ali Free Zone, Dubai, ROOT FZE provides international trading and commercial purchasing services for businesses seeking competitive products and reliable sourcing opportunities.</p>
              <p>Whether you need a specific product, an alternative supplier, a better commercial offer or a partner to develop a new market, we help you evaluate options and move forward on clear commercial terms.</p>
            </div>
          </div>
        </section>
        <section className="py-16 md:py-20 bg-muted/30" id="services">
          <div className="container mx-auto px-4">
            <div className="mb-10 max-w-3xl">
              <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-3">Our Commercial Services</h2>
              <p className="text-lg text-muted-foreground">From identifying opportunities to arranging purchases and developing business relationships.</p>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {services.map((service, i) => {
                const Icon = serviceIcons[i];
                return <a key={service.id} href={"/services#" + service.id} className="group bg-white rounded-xl p-7 md:p-8 border border-border shadow-sm hover:shadow-lg hover:border-primary/40 transition-all flex flex-col">
                  <div className="inline-flex self-start p-3 bg-primary/10 rounded-lg text-primary mb-5"><Icon size={29} /></div>
                  <h3 className="text-2xl font-bold text-foreground mb-3">{service.title}</h3>
                  <p className="text-muted-foreground leading-relaxed flex-1 mb-6">{service.description}</p>
                  <div className="flex items-center gap-2 text-primary font-semibold group-hover:gap-3 transition-all">Learn More <ArrowRight size={18} /></div>
                </a>;
              })}
            </div>
          </div>
        </section>
        <section className="py-16 md:py-20 bg-white">
          <div className="container mx-auto px-4">
            <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-3">Technology & Product Focus</h2>
            <p className="text-lg text-muted-foreground max-w-3xl mb-10">Our core product categories include a wide range of international technology brands and solutions, based on customer requirements and supplier availability.</p>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {categories.map(category => <article key={category.title} className="overflow-hidden rounded-xl border border-border bg-white shadow-sm">
                <img src={category.image} alt={category.title} loading="lazy" className="h-56 w-full object-cover bg-muted" />
                <div className="p-6">
                  <h3 className="text-xl font-bold text-foreground mb-2">{category.title}</h3>
                  <p className="text-muted-foreground leading-relaxed">{category.description}</p>
                </div>
              </article>)}
            </div>
          </div>
        </section>
        <section className="py-16 md:py-20 bg-muted/30">
          <div className="container mx-auto px-4">
            <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-10">How We Work</h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
              {[
                ["Understand Your Requirements", "Define products, specifications, quantities and purchasing objectives."],
                ["Research & Compare", "Identify suppliers and compare availability, pricing and commercial terms."],
                ["Recommend Options", "Present viable opportunities and negotiate the agreed commercial conditions."],
                ["Coordinate the Purchase", "Proceed on approved terms and keep you informed throughout the commercial process."],
              ].map(([title, description]) => <div key={title} className="rounded-xl border border-border p-6 bg-white">
                <CheckCircle2 className="text-primary mb-4" size={26}/>
                <h3 className="text-lg font-bold mb-2">{title}</h3>
                <p className="text-muted-foreground text-sm leading-relaxed">{description}</p>
              </div>)}
            </div>
          </div>
        </section>
        <section className="py-16 md:py-20 bg-secondary text-white">
          <div className="container mx-auto px-4 text-center">
            <h2 className="text-3xl md:text-4xl font-bold mb-5">Looking for a Better Commercial Opportunity?</h2>
            <p className="text-lg text-white/90 max-w-2xl mx-auto mb-8">Tell us what you want to buy, source or represent. Let's explore the right solution for your business.</p>
            <Link href="/contact" className="inline-flex items-center gap-2 bg-primary hover:brightness-110 text-white font-semibold px-8 py-4 rounded-lg transition">Get in Touch <ArrowRight size={20}/></Link>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  );
}
