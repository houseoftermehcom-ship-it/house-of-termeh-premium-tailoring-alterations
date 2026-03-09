import React from 'react';
import { SEO } from '@/components/SEO';
import { 
  Scissors, 
  Zap, 
  Heart, 
  User, 
  Sparkles, 
  Shirt, 
  Home, 
  RotateCcw, 
  ShieldCheck, 
  Ruler, 
  Package, 
  Hammer, 
  RefreshCw, 
  Layers 
} from 'lucide-react';
import { Link } from 'react-router-dom';
const SERVICES = [
  { icon: Heart, title: "Bridal & Wedding", slug: "wedding-dress-alterations", desc: "Expert fittings and bustles for your special day." },
  { icon: User, title: "Suit Tailoring", slug: "suit-tailoring", desc: "Sharp, professional fittings for jackets and trousers." },
  { icon: Zap, title: "Rush Services", slug: "emergency-rush-services", desc: "Same-day and next-day emergency alterations." },
  { icon: Sparkles, title: "Evening Gowns", slug: "prom-evening-wear", desc: "Precision adjustments for prom and gala attire." },
  { icon: RotateCcw, title: "Vintage Restoration", slug: "vintage-restoration", desc: "Modernize and restore heritage garments." },
  { icon: RefreshCw, title: "Coat Relining", slug: "coat-relining", desc: "Extend the life of outerwear with premium new linings." },
  { icon: Shirt, title: "Blouses & Shirts", slug: "shirt-blouse-fittings", desc: "Custom tapering and sleeve adjustments." },
  { icon: Scissors, title: "Skirt Alterations", slug: "skirt-alterations", desc: "Expert hemming and waist adjustments for all styles." },
  { icon: Layers, title: "Denim & Jeans", slug: "jean-hemming", desc: "Original hems and precision tapering." },
  { icon: Hammer, title: "Leather & Suede", slug: "leather-jacket-repairs", desc: "Specialized repairs for heavy outerwear." },
  { icon: Package, title: "Zipper & Repairs", slug: "zipper-replacement", desc: "Reliable replacement for all garment types." },
  { icon: ShieldCheck, title: "Uniform Fittings", slug: "uniform-alterations", desc: "Military and professional regulation tailoring." },
  { icon: Home, title: "Curtains & Drapes", slug: "curtains-drapes-alterations", desc: "Professional home decor hemming." },
  { icon: Ruler, title: "General Resizing", slug: "general-resizing", desc: "Comprehensive fit changes for weight loss or gain." }
];
export function ServicesHubPage() {
  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      <SEO
        title="Professional Tailoring Services | Germantown MD"
        description="Explore 14+ specialized tailoring services at House of Termeh. From bridal alterations and suit fittings to rush repairs and home decor hemming."
      />
      <div className="py-8 md:py-10 lg:py-12">
        <div className="max-w-3xl mb-16">
          <h1 className="text-5xl md:text-6xl mb-6">Our Tailoring <span className="text-termeh-gold italic">Services</span></h1>
          <p className="text-lg text-muted-foreground leading-relaxed">
            At House of Termeh, we provide a comprehensive suite of alteration services. From the most delicate bridal silks to heavy-duty military uniforms, our master tailors handle every stitch with decades of expertise.
          </p>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          {SERVICES.map((service, idx) => (
            <Link
              key={idx}
              to={`/services/${service.slug}`}
              className="bg-white p-8 border border-termeh-gold/5 hover:border-termeh-gold transition-all duration-300 shadow-sm hover:shadow-xl group flex flex-col h-full"
            >
              <service.icon className="w-10 h-10 text-termeh-gold mb-6 group-hover:scale-110 transition-transform" />
              <h3 className="text-xl mb-3 font-serif text-termeh-black">{service.title}</h3>
              <p className="text-muted-foreground text-sm mb-6 leading-relaxed flex-grow">
                {service.desc}
              </p>
              <div className="text-[10px] font-bold uppercase tracking-widest text-termeh-black group-hover:text-termeh-gold flex items-center gap-2">
                Learn More <span className="text-lg">→</span>
              </div>
            </Link>
          ))}
        </div>
        <section className="mt-24 py-16 bg-white border border-termeh-gold/10 p-8 md:p-12 text-center">
          <div className="max-w-3xl mx-auto space-y-6">
            <h2 className="text-3xl font-serif">Don't see what you're looking for?</h2>
            <p className="text-muted-foreground leading-relaxed">
              Our master tailors are capable of handling unique requests and complex garment engineering. Contact us today to discuss your specific needs or to schedule a consultation.
            </p>
            <div className="flex flex-col sm:flex-row justify-center gap-4 pt-4">
              <Link to="/contact" className="inline-flex items-center justify-center px-8 py-4 bg-termeh-black text-white hover:bg-termeh-gold transition-all font-bold uppercase tracking-widest text-sm rounded-none">
                Get A Quote
              </Link>
              <Link to="/price-list" className="inline-flex items-center justify-center px-8 py-4 border border-termeh-black text-termeh-black hover:bg-termeh-black hover:text-white transition-all font-bold uppercase tracking-widest text-sm rounded-none">
                View Price Ranges
              </Link>
            </div>
          </div>
        </section>
      </div>
    </div>
  );
}