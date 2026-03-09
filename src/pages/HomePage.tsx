import React from 'react';
import { Link } from 'react-router-dom';
import { SEO } from '@/components/SEO';
import { Button } from '@/components/ui/button';
import { Scissors, Star, ShieldCheck, Clock, MapPin } from 'lucide-react';
import { motion } from 'framer-motion';
export function HomePage() {
  return (
    <>
      <SEO
        title="Premium Tailoring & Alterations in Germantown, MD"
        description="House of Termeh offers expert luxury tailoring, wedding dress alterations, suit fittings, and rush services in Germantown, Maryland. Serving the DMV area with precision and care."
      />
      {/* Hero Section */}
      <section className="relative h-[90vh] md:h-[85vh] flex items-center overflow-hidden bg-termeh-black">
        <div className="absolute inset-0">
          <img
            src="https://images.unsplash.com/photo-1594932224828-b4b059b6f68d?q=80&w=2000&auto=format&fit=crop"
            alt="Tailoring craftsmanship"
            className="w-full h-full object-cover"
          />
          {/* Enhanced Overlay for text legibility, deeper on mobile */}
          <div className="absolute inset-0 bg-gradient-to-b md:bg-gradient-to-r from-termeh-black via-termeh-black/70 md:via-termeh-black/60 to-transparent" />
        </div>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 w-full">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="max-w-2xl"
          >
            <span className="text-termeh-gold uppercase tracking-[0.3em] font-bold text-xs md:text-sm block mb-4">Master Tailors since 1998</span>
            <h1 className="text-4xl sm:text-5xl md:text-7xl text-white font-serif leading-tight mb-6">
              Premium Tailoring & Alterations in <span className="text-termeh-gold italic">Germantown, MD</span>
            </h1>
            <p className="text-base md:text-lg text-gray-200 mb-10 leading-relaxed max-w-xl">
              Experience the perfect fit with House of Termeh. We specialize in luxury alterations, bridal gowns, and bespoke tailoring for men and women.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 sm:gap-5">
              <Button
                asChild
                size="lg"
                className="bg-termeh-gold hover:bg-white hover:text-termeh-black text-white font-bold uppercase tracking-widest rounded-none px-8 md:px-10 h-14 md:h-16 transition-all duration-300 border-none w-full sm:w-auto"
              >
                <Link to="/contact">Book Your Fitting</Link>
              </Button>
              <Button
                asChild
                variant="outline"
                size="lg"
                className="bg-transparent border-2 border-white text-white hover:bg-white hover:text-termeh-black font-bold uppercase tracking-widest rounded-none px-8 md:px-10 h-14 md:h-16 transition-all duration-300 w-full sm:w-auto shadow-lg"
              >
                <Link to="/services">View Services</Link>
              </Button>
            </div>
          </motion.div>
        </div>
      </section>
      {/* Trust Indicators */}
      <section className="py-12 border-b bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-8">
            {[
              { icon: Scissors, label: "Expert Craftsmanship" },
              { icon: Star, label: "5-Star Local Reviews" },
              { icon: Clock, label: "Rush Orders Available" },
              { icon: ShieldCheck, label: "Guaranteed Satisfaction" }
            ].map((item, i) => (
              <div key={i} className="flex flex-col items-center text-center space-y-2 group">
                <item.icon className="w-5 h-5 md:w-6 md:h-6 text-termeh-gold transition-transform group-hover:scale-110" />
                <span className="text-[10px] md:text-xs font-bold uppercase tracking-[0.2em] text-termeh-black">{item.label}</span>
              </div>
            ))}
          </div>
        </div>
      </section>
      {/* Services Hub CTA */}
      <section className="py-20 md:py-24 bg-termeh-cream">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-5xl mb-4 font-serif">Precision For Every Occasion</h2>
            <div className="w-20 h-1 bg-termeh-gold mx-auto mb-6"></div>
            <p className="text-muted-foreground max-w-2xl mx-auto text-base md:text-lg">From bridal gowns to casual wear, our master tailors ensure every garment is executed with surgical precision and artistic flair.</p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <ServiceCard
              title="Wedding & Bridal"
              desc="Comprehensive bridal alterations for the perfect silhouette on your special day."
              img="https://images.unsplash.com/photo-1549419229-aa4407886a11?q=80&w=800&auto=format&fit=crop"
            />
            <ServiceCard
              title="Suits & Formal"
              desc="Professional suit tapering, jacket resizing, and formal evening wear adjustments."
              img="https://images.unsplash.com/photo-1593032465175-481ac7f401a0?q=80&w=800&auto=format&fit=crop"
            />
            <ServiceCard
              title="Everyday Essentials"
              desc="Jean hemming, zipper replacements, and general garment repairs with quick turnaround."
              img="https://images.unsplash.com/photo-1516733725897-1aa73b87c8e8?q=80&w=800&auto=format&fit=crop"
            />
          </div>
        </div>
      </section>
      {/* Local Relevance Section */}
      <section className="py-20 md:py-24 bg-termeh-black text-white overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col lg:flex-row items-center gap-12 md:gap-16">
          <div className="flex-1 space-y-6 order-2 lg:order-1">
            <div className="flex items-center gap-2 text-termeh-gold uppercase tracking-[0.2em] text-xs font-bold">
              <MapPin className="w-4 h-4" /> Local DMV Specialists
            </div>
            <h2 className="text-3xl md:text-5xl font-serif">Serving the Germantown Community</h2>
            <p className="text-gray-400 leading-relaxed text-base md:text-lg">
              Conveniently located in Germantown, MD, we are proud to serve residents of Gaithersburg, Rockville, Bethesda, and Frederick. Whether you're preparing for a gala in DC or need a quick repair for a local meeting, House of Termeh is your destination for excellence.
            </p>
            <Button asChild variant="outline" className="border-termeh-gold text-termeh-gold hover:bg-termeh-gold hover:text-white rounded-none px-8 h-12 font-bold uppercase tracking-widest transition-all w-full sm:w-auto">
              <Link to="/contact">Get Directions</Link>
            </Button>
          </div>
          <div className="flex-1 relative order-1 lg:order-2 w-full max-w-lg lg:max-w-none">
            <div className="aspect-[4/3] border-2 border-termeh-gold/30 p-4">
              <img
                src="https://images.unsplash.com/photo-1517677208171-0bc6725a3e60?q=80&w=1000&auto=format&fit=crop"
                alt="Germantown tailoring studio"
                className="w-full h-full object-cover"
              />
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
function ServiceCard({ title, desc, img }: { title: string, desc: string, img: string }) {
  return (
    <Link to="/services" className="group block relative overflow-hidden bg-white shadow-lg">
      <div className="aspect-[3/4] overflow-hidden">
        <img src={img} alt={title} className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110" />
      </div>
      <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/30 to-transparent flex flex-col justify-end p-6 md:p-8">
        <h3 className="text-2xl text-white mb-2 font-serif">{title}</h3>
        <p className="text-gray-300 text-sm opacity-0 transform translate-y-4 transition-all duration-500 group-hover:opacity-100 group-hover:translate-y-0 hidden md:block">{desc}</p>
        <p className="text-gray-300 text-sm md:hidden">{desc}</p>
        <div className="mt-4 w-12 h-0.5 bg-termeh-gold transform scale-x-0 group-hover:scale-x-100 transition-transform origin-left duration-500"></div>
      </div>
    </Link>
  );
}