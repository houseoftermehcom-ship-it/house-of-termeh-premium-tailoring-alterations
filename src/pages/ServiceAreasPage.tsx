import React from 'react';
import { SEO } from '@/components/SEO';
import { MapPin, Navigation, Map, Globe } from 'lucide-react';
import { Link } from 'react-router-dom';
import { Button } from '@/components/ui/button';
const LOCATIONS = [
  { name: "Germantown, MD", status: "Primary Studio", details: "Our main tailoring house is located in the heart of Germantown, serving the immediate 20874 and 20876 zip codes." },
  { name: "Gaithersburg, MD", status: "5-10 Min Drive", details: "Conveniently serving residents of Kentlands, Lakelands, and Montgomery Village with premium alterations." },
  { name: "Rockville, MD", status: "15 Min Drive", details: "Professional suit and bridal alterations for downtown Rockville and the I-270 corridor." },
  { name: "Bethesda, MD", status: "25 Min Drive", details: "The preferred destination for luxury fashion and evening wear alterations for Bethesda residents." },
  { name: "Potomac, MD", status: "20 Min Drive", details: "Specialized bridal services and delicate fabric repairs for Potomac's discerning clientele." },
  { name: "Frederick, MD", status: "20 Min Drive", details: "Expert tailoring services serving the growing community of Frederick and surrounding areas." }
];
export function ServiceAreasPage() {
  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      <SEO
        title="Tailoring Service Areas | Germantown, Rockville, Bethesda & DMV"
        description="House of Termeh serves the entire DMV region including Germantown, Gaithersburg, Rockville, Bethesda, and Potomac. Professional tailoring with easy studio access."
      />
      <div className="py-8 md:py-10 lg:py-12">
        <div className="max-w-3xl mb-16">
          <h1 className="text-5xl md:text-6xl mb-6">Serving the <span className="text-termeh-gold italic">DMV Region</span></h1>
          <p className="text-lg text-muted-foreground leading-relaxed">
            While our studio is based in Germantown, Maryland, our reputation for excellence draws clients from across the DC metropolitan area. We are proud to be the trusted destination for luxury alterations in Montgomery County and beyond.
          </p>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {LOCATIONS.map((loc, i) => (
            <div key={i} className="bg-white p-8 shadow-sm border-b-4 border-termeh-gold/20 hover:border-termeh-gold transition-all group">
              <MapPin className="w-8 h-8 text-termeh-gold mb-4 group-hover:scale-110 transition-transform" />
              <h3 className="text-xl font-serif mb-2 text-termeh-black">{loc.name}</h3>
              <span className="inline-block bg-termeh-cream text-[10px] font-bold uppercase tracking-widest px-2 py-1 mb-4 text-termeh-gold">
                {loc.status}
              </span>
              <p className="text-sm text-muted-foreground leading-relaxed">
                {loc.details}
              </p>
            </div>
          ))}
        </div>
        <div className="mt-24 grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          <div className="space-y-8">
            <h2 className="text-4xl font-serif text-termeh-black">Why Clients Travel to Us</h2>
            <div className="space-y-6">
              <div className="flex gap-4">
                <div className="flex-shrink-0 w-12 h-12 bg-white flex items-center justify-center text-termeh-gold shadow-sm border border-termeh-gold/10">
                  <Navigation className="w-6 h-6" />
                </div>
                <div>
                  <h4 className="font-bold text-termeh-black uppercase tracking-wider text-sm">Convenient Studio Access</h4>
                  <p className="text-sm text-muted-foreground">Easy parking and a spacious fitting studio designed for comfort and privacy, far from the stress of mall tailoring.</p>
                </div>
              </div>
              <div className="flex gap-4">
                <div className="flex-shrink-0 w-12 h-12 bg-white flex items-center justify-center text-termeh-gold shadow-sm border border-termeh-gold/10">
                  <Globe className="w-6 h-6" />
                </div>
                <div>
                  <h4 className="font-bold text-termeh-black uppercase tracking-wider text-sm">DMV-Wide Reputation</h4>
                  <p className="text-sm text-muted-foreground">Trusted by bridal boutiques and professionals from Tysons Corner to Downtown Frederick for consistent high-end results.</p>
                </div>
              </div>
              <div className="flex gap-4">
                <div className="flex-shrink-0 w-12 h-12 bg-white flex items-center justify-center text-termeh-gold shadow-sm border border-termeh-gold/10">
                  <Map className="w-6 h-6" />
                </div>
                <div>
                  <h4 className="font-bold text-termeh-black uppercase tracking-wider text-sm">Regional Service Excellence</h4>
                  <p className="text-sm text-muted-foreground">We understand the local events calendar—from DC charity gala seasons to Montgomery County graduation cycles.</p>
                </div>
              </div>
            </div>
            <Button asChild size="lg" className="rounded-none h-14 px-8 bg-termeh-gold hover:bg-termeh-black transition-all text-white">
              <Link to="/contact">Get Directions to Studio</Link>
            </Button>
          </div>
          <div className="aspect-[4/3] bg-gray-200 border-8 border-white shadow-2xl relative overflow-hidden group">
             <img
              src="https://images.unsplash.com/photo-1524666041070-9d87656c25bb?q=80&w=1000"
              alt="Montgomery County DMV Region"
              className="w-full h-full object-cover grayscale hover:grayscale-0 transition-all duration-1000 group-hover:scale-105"
             />
             <div className="absolute inset-0 bg-termeh-black/20 flex items-center justify-center pointer-events-none group-hover:bg-transparent transition-colors duration-500">
                <div className="bg-white p-4 shadow-xl border border-termeh-gold/20">
                  <span className="text-xs font-bold uppercase tracking-[0.2em] text-termeh-gold">Studio Location: Germantown</span>
                </div>
             </div>
          </div>
        </div>
      </div>
    </div>
  );
}