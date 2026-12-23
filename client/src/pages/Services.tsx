import Header from "@/components/Header";
import Footer from "@/components/Footer";
import { ArrowRight, ShoppingBag, ClipboardList, Search, Handshake, CheckCircle2 } from "lucide-react";
import { Link } from "wouter";
import { categories, services } from "@/lib/business";

const serviceIcons = [ShoppingBag, ClipboardList, Search, Handshake];

export default function Services() {
  return (
    <div className="min-h-screen flex flex-col bg-background">
      <Header />
      <main className="flex-1">
        <section className="bg-secondary text-white py-16 md:py-24">
          <div className="container mx-auto px-4">
            <h1 className="text-4xl md:text-6xl font-bold mb-4">Commercial Services</h1>
            <p className="text-lg md:text-xl text-white/90 max-w-3xl leading-relaxed">International trading, outsourced procurement, supplier sourcing, and commercial agency opportunities for your business.</p>
          </div>
        </section>
        <section className="py-12 md:py-20">
          <div className="container mx-auto px-4 space-y-8">
            {services.map((service, i) => {
              const Icon = serviceIcons[i];
              return <article id={service.id} key={service.id} className="scroll-mt-28 bg-white rounded-xl border border-border overflow-hidden shadow-sm">
                <div className="p-7 md:p-10 grid gap-8 lg:grid-cols-[1.1fr_1fr]">
                  <div>
                    <Icon size={32} className="text-primary mb-4"/>
                    <p className="font-semibold text-primary text-sm mb-2">{service.subtitle}</p>
                    <h2 className="text-2xl md:text-3xl font-bold mb-4">{service.title}</h2>
                    <p className="text-lg text-muted-foreground leading-relaxed mb-4">{service.description}</p>
                    <p className="text-muted-foreground leading-relaxed mb-6">{service.details}</p>
                    <Link href={"/contact?service=" + service.id} className="inline-flex items-center gap-2 font-semibold text-primary hover:underline">Request Information <ArrowRight size={18}/></Link>
                  </div>
                  <div className="bg-muted/30 rounded-lg p-6">
                    <h3 className="font-bold text-lg mb-4">Key Capabilities</h3>
                    <ul className="space-y-4">
                      {service.features.map(feature => <li key={feature} className="flex items-start gap-3 text-muted-foreground"><CheckCircle2 size={19} className="text-primary mt-0.5 shrink-0"/><span>{feature}</span></li>)}
                    </ul>
                  </div>
                </div>
              </article>;
            })}
          </div>
        </section>
        <section className="bg-white py-16">
          <div className="container mx-auto px-4">
            <h2 className="text-3xl md:text-4xl font-bold mb-8">Product Categories</h2>
            <div className="grid md:grid-cols-3 gap-6">
              {categories.map(category => <article key={category.title} className="bg-background rounded-xl overflow-hidden border border-border">
                <img src={category.image} alt={category.title} loading="lazy" className="h-52 w-full object-cover"/>
                <div className="p-6"><h3 className="font-bold text-xl mb-2">{category.title}</h3><p className="text-muted-foreground">{category.description}</p></div>
              </article>)}
            </div>
          </div>
        </section>
        <section className="bg-secondary text-white py-16">
          <div className="container mx-auto px-4 text-center">
            <h2 className="text-3xl md:text-4xl font-bold mb-5">Let's Find the Right Business Solution</h2>
            <Link href="/contact" className="inline-flex rounded-lg bg-primary px-8 py-4 text-white font-semibold items-center gap-2 hover:brightness-110">Contact ROOT FZE <ArrowRight size={19}/></Link>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  );
}
