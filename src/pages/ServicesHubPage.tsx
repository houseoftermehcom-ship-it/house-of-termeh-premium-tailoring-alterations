import React from 'react';
import { SEO } from '@/components/SEO';
import { AppLayout } from '@/components/layout/AppLayout';
import { Scissors, Zap, Heart, User, Sparkles, Shirt } from 'lucide-react';
import { Link } from 'react-router-dom';
const SERVICES = [
  {
    icon: Heart,
    title: "Bridal & Wedding Alterations",
    slug: "wedding-dress-alterations",
    desc: "Bespoke bridal gown fittings, bustles, resizing, and neckline modifications for the perfect wedding look."
  },
  {
    icon: User,
    title: "Menswear & Suit Fitting",
    slug: "suit-tailoring",
    desc: "Modern suit tapering, jacket sleeve adjustments, shoulder modifications, and pant hemming."
  },
  {
    icon: Sparkles,
    title: "Prom & Evening Wear",
    slug: "prom-evening-wear",
    desc: "Expert adjustments for evening gowns, prom dresses, and cocktail attire to ensure you stand out."
  },
  {
    icon: Shirt,
    title: "Outerwear & Leather",
    slug: "leather-jacket-repairs",
    desc: "Professional resizing of leather jackets, heavy coats, and complex outerwear garments."
  },
  {
    icon: Scissors,
    title: "Hems & Tapering",
    slug: "jean-hemming",
    desc: "Original jean hems, trouser tapering, and general length adjustments for a polished fit."
  },
  {
    icon: Zap,
    title: "Rush Alterations",
    slug: "emergency-rush-services",
    desc: "Same-day or next-day turnaround for urgent tailoring needs and event emergencies."
  }
];
export function ServicesHubPage() {
  return (
    <>
      <SEO 
        title="Professional Tailoring Services | Germantown MD"
        description="Explore our full range of tailoring services at House of Termeh. From bridal alterations and suit fittings to rush repairs, we handle every garment with master precision."
      />
      <section className="py-20 bg-termeh-cream">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl mb-16">
            <h1 className="text-5xl md:text-6xl mb-6">Our Tailoring <span className="text-termeh-gold italic">Services</span></h1>
            <p className="text-lg text-muted-foreground leading-relaxed">
              At House of Termeh, we believe that true style starts with a perfect fit. Our master tailors bring over 25 years of experience to Germantown, MD, offering a full spectrum of high-end alteration services for every garment in your wardrobe.
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {SERVICES.map((service, idx) => (
              <div 
                key={idx} 
                className="bg-white p-8 border-t-2 border-transparent hover:border-termeh-gold transition-all duration-300 shadow-sm hover:shadow-xl group"
              >
                <service.icon className="w-10 h-10 text-termeh-gold mb-6 group-hover:scale-110 transition-transform" />
                <h3 className="text-2xl mb-4 font-serif">{service.title}</h3>
                <p className="text-muted-foreground text-sm mb-6 leading-relaxed">
                  {service.desc}
                </p>
                <Link 
                  to={`/services/${service.slug}`} 
                  className="text-xs font-bold uppercase tracking-widest text-termeh-black hover:text-termeh-gold flex items-center gap-2"
                >
                  Learn More <span className="text-lg">→</span>
                </Link>
              </div>
            ))}
          </div>
        </div>
      </section>
      {/* Local SEO Text Section */}
      <section className="py-16 bg-white border-t">
        <div className="max-w-4xl mx-auto px-4 text-center">
          <h2 className="text-2xl mb-4">Why Choose House of Termeh?</h2>
          <p className="text-muted-foreground leading-relaxed">
            As Germantown's premier tailoring destination, we understand the local community's needs—from the high standards of DC professionals to the urgent needs of wedding parties at nearby venues. Our commitment to quality, speed, and discretion has made us the trusted choice for alterations in the DMV area for decades.
          </p>
        </div>
      </section>
    </>
  );
}