import React from 'react';
import { useParams, Link, Navigate } from 'react-router-dom';
import { SERVICES_CONTENT } from '@/data/services-content';
import { SEO } from '@/components/SEO';
import { Button } from '@/components/ui/button';
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from '@/components/ui/accordion';
import { ChevronRight, CheckCircle2, Scissors, Quote } from 'lucide-react';
import { motion } from 'framer-motion';
export function ServiceDetailsPage() {
  const { slug } = useParams<{ slug: string }>();
  const service = slug ? SERVICES_CONTENT[slug] : null;
  if (!service) {
    return <Navigate to="/services" replace />;
  }
  return (
    <>
      <SEO
        title={service.title}
        description={service.metaDescription}
        canonicalUrl={`https://houseoftermeh.com/services/${service.slug}`}
      />
      {/* Hero Section */}
      <section className="relative py-24 min-h-[60vh] lg:min-h-[80vh] bg-termeh-black text-white overflow-hidden">
        <div className="absolute inset-0 opacity-30">
          <img 
            src={service.image} 
            alt={service.h1} 
            className="w-full h-full object-cover"
            loading="eager"
            fetchPriority="high"
            width="1200"
            height="800"
            onError={(e) => console.error('Hero image failed to load:', e.currentTarget.src)}
          />
        </div>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="flex items-center gap-2 text-termeh-gold text-xs font-bold uppercase tracking-[0.2em] mb-4">
            <Link to="/" className="hover:text-white transition-colors">Home</Link>
            <ChevronRight className="w-3 h-3" />
            <Link to="/services" className="hover:text-white transition-colors">Services</Link>
            <ChevronRight className="w-3 h-3" />
            <span className="text-white/60">{service.h1}</span>
          </div>
          <motion.h1 
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            className="text-5xl md:text-7xl font-serif mb-6 leading-tight max-w-4xl"
          >
            {service.h1}
          </motion.h1>
          <div className="w-24 h-1 bg-termeh-gold mb-8"></div>
          <Button asChild size="lg" className="bg-termeh-gold hover:bg-white hover:text-black rounded-none h-14 px-8">
            <Link to="/contact">Book A Fitting</Link>
          </Button>
        </div>
      </section>
      {/* Main Content */}
      <section className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-16">
            <div className="lg:col-span-7 space-y-8">
              <div className="prose prose-lg max-w-none">
                {service.content.map((p, i) => (
                  <p key={i} className="text-muted-foreground leading-relaxed text-lg mb-6">
                    {p}
                  </p>
                ))}
              </div>
              <div className="bg-termeh-cream p-10 border-l-4 border-termeh-gold italic relative">
                <Quote className="absolute top-4 right-4 w-12 h-12 text-termeh-gold/10" />
                <p className="text-xl font-serif text-termeh-black relative z-10">
                  "Every garment tells a story, and our job is to ensure that story fits you perfectly."
                </p>
                <p className="mt-4 font-bold uppercase tracking-widest text-xs">— Master Tailor, House of Termeh</p>
              </div>
              <div className="pt-8">
                <h3 className="text-2xl font-serif mb-6 text-termeh-black">Factors Affecting Pricing</h3>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  {service.pricingFactors.map((factor, i) => (
                    <div key={i} className="flex items-start gap-3">
                      <CheckCircle2 className="w-5 h-5 text-termeh-gold flex-shrink-0 mt-0.5" />
                      <span className="text-sm text-muted-foreground">{factor}</span>
                    </div>
                  ))}
                </div>
                <div className="mt-8">
                  <Link to="/price-list" className="text-termeh-gold font-bold text-xs uppercase tracking-widest hover:underline flex items-center gap-2">
                    View Base Price Ranges <ChevronRight className="w-3 h-3" />
                  </Link>
                </div>
              </div>
            </div>
            <div className="lg:col-span-5">
              <div className="sticky top-32 space-y-12">
                <div className="bg-termeh-black text-white p-8">
                  <h3 className="text-2xl font-serif mb-4 text-termeh-gold">Service FAQs</h3>
                  <Accordion type="single" collapsible className="w-full">
                    {service.faqs.map((faq, i) => (
                      <AccordionItem key={i} value={`item-${i}`} className="border-white/10">
                        <AccordionTrigger className="text-left hover:text-termeh-gold font-medium py-4">
                          {faq.q}
                        </AccordionTrigger>
                        <AccordionContent className="text-gray-400 leading-relaxed pb-4">
                          {faq.a}
                        </AccordionContent>
                      </AccordionItem>
                    ))}
                  </Accordion>
                </div>
                <div className="border-2 border-termeh-gold p-8 text-center space-y-6">
                  <Scissors className="w-12 h-12 text-termeh-gold mx-auto" />
                  <h4 className="text-xl font-serif">Ready for the perfect fit?</h4>
                  <p className="text-sm text-muted-foreground">Appointments are recommended for all fitting services to ensure dedicated attention from our master tailors.</p>
                  <Button asChild className="w-full rounded-none h-12 bg-termeh-black hover:bg-termeh-gold transition-colors">
                    <Link to="/contact">Schedule Appointment</Link>
                  </Button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}