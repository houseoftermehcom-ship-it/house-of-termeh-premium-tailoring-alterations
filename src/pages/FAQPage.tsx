import React from 'react';
import { SEO } from '@/components/SEO';
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from '@/components/ui/accordion';
import { Button } from '@/components/ui/button';
import { Link } from 'react-router-dom';
import { HelpCircle, MessageSquare } from 'lucide-react';
const FAQ_CATEGORIES = [
  {
    name: "Appointments & Timing",
    questions: [
      { q: "Do I need an appointment?", a: "Yes, we recommend booking a fitting appointment to ensure we can dedicate sufficient time to your garment and answer all your questions." },
      { q: "How long do alterations take?", a: "Standard alterations usually take 7-14 days. Complex items like bridal gowns require 4-8 weeks. Rush services are available for a fee." },
      { q: "What should I bring to my fitting?", a: "Always bring the shoes you plan to wear with the garment, as well as any specific undergarments to ensure the measurements are accurate." }
    ]
  },
  {
    name: "Pricing & Payments",
    questions: [
      { q: "How much will my alterations cost?", a: "Pricing varies based on garment construction and fabric. We provide firm quotes during your initial fitting. See our Price List page for baseline estimates." },
      { q: "Do you require a deposit?", a: "For large projects like bridal or multi-item orders, we may require a deposit at the time of the first fitting." },
      { q: "What payment methods do you accept?", a: "We accept all major credit cards, Apple Pay, and cash." }
    ]
  },
  {
    name: "Service Details",
    questions: [
      { q: "Can you fix leather or suede?", a: "Yes, we have specialized heavy-duty machinery and expertise for leather, suede, and heavy outerwear." },
      { q: "Do you offer steaming or pressing?", a: "All altered garments are professionally pressed before pickup. We also offer stand-alone steaming services for formal wear." },
      { q: "Can you resize a garment more than 2 sizes?", a: "Often yes, but it depends on the garment's construction. We can advise you after a physical inspection." }
    ]
  }
];
export function FAQPage() {
  const faqSchema = JSON.stringify({
    "@context": "https://schema.org",
    "@type": "FAQPage",
    "mainEntity": FAQ_CATEGORIES.flatMap(cat => cat.questions).map(q => ({
      "@type": "Question",
      "name": q.q,
      "acceptedAnswer": {
        "@type": "Answer",
        "text": q.a
      }
    }))
  });
  return (
    <>
      <SEO
        title="Frequently Asked Questions | Tailoring Germantown"
        description="Find answers to common questions about tailoring, alterations, bridal fittings, and rush services at House of Termeh in Germantown, MD."
        schema={faqSchema}
      />
      <section className="py-24 bg-termeh-cream">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16 space-y-4">
            <HelpCircle className="w-12 h-12 text-termeh-gold mx-auto" />
            <h1 className="text-5xl md:text-6xl font-serif">Frequently Asked <span className="text-termeh-gold italic">Questions</span></h1>
            <p className="text-muted-foreground text-lg">Everything you need to know about our professional tailoring process.</p>
          </div>
          <div className="space-y-12">
            {FAQ_CATEGORIES.map((category, idx) => (
              <div key={idx} className="bg-white p-8 md:p-12 shadow-sm border border-termeh-gold/10">
                <h2 className="text-2xl font-serif mb-6 text-termeh-black border-b border-termeh-gold/20 pb-4">{category.name}</h2>
                <Accordion type="single" collapsible className="w-full">
                  {category.questions.map((item, i) => (
                    <AccordionItem key={i} value={`cat-${idx}-item-${i}`} className="border-b last:border-0 border-gray-100">
                      <AccordionTrigger className="text-left font-medium py-6 hover:text-termeh-gold transition-colors">
                        {item.q}
                      </AccordionTrigger>
                      <AccordionContent className="text-muted-foreground leading-relaxed text-lg pb-6">
                        {item.a}
                      </AccordionContent>
                    </AccordionItem>
                  ))}
                </Accordion>
              </div>
            ))}
          </div>
          <div className="mt-20 text-center space-y-8 bg-termeh-black text-white py-16 px-8 relative overflow-hidden">
            <div className="absolute top-0 right-0 w-32 h-32 bg-termeh-gold/10 rounded-full -mr-16 -mt-16"></div>
            <MessageSquare className="w-10 h-10 text-termeh-gold mx-auto" />
            <h2 className="text-3xl font-serif">Still have a question?</h2>
            <p className="text-gray-400 max-w-lg mx-auto">If you didn't find the answer you were looking for, feel free to reach out to our team directly.</p>
            <div className="flex flex-col sm:flex-row justify-center gap-4">
              <Button asChild className="rounded-none bg-termeh-gold text-white hover:bg-white hover:text-black h-12 px-8">
                <Link to="/contact">Contact Us</Link>
              </Button>
              <Button asChild variant="outline" className="border-white text-white rounded-none hover:bg-white hover:text-black h-12 px-8">
                <a href="tel:2405550123">Call (240) 555-0123</a>
              </Button>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}