import React from 'react';
import { SEO } from '@/components/SEO';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Info } from 'lucide-react';
const PRICE_CATEGORIES = [
  {
    title: "Bottoms",
    items: [
      { name: "Hem Pants (Standard)", price: "from $20" },
      { name: "Hem Pants (Original Jean)", price: "from $25" },
      { name: "Taper Legs", price: "from $35" },
      { name: "Waist In/Out", price: "from $30" },
      { name: "Replace Zipper", price: "from $25" }
    ]
  },
  {
    title: "Tops & Jackets",
    items: [
      { name: "Shorten Sleeves (No vent)", price: "from $35" },
      { name: "Shorten Sleeves (With vent)", price: "from $55" },
      { name: "Side Seams In/Out", price: "from $40" },
      { name: "Shoulder Adjustment", price: "from $75" },
      { name: "Shorten Jacket Length", price: "from $60" }
    ]
  },
  {
    title: "Formal & Bridal",
    items: [
      { name: "Wedding Gown Hem", price: "from $150" },
      { name: "Wedding Gown Bustle", price: "from $85" },
      { name: "Formal Dress Hem", price: "from $65" },
      { name: "Take in Sides (Formal)", price: "from $50" },
      { name: "Bodice Adjustments", price: "from $75" }
    ]
  }
];
export function PriceListPage() {
  return (
    <>
      <SEO 
        title="Tailoring & Alterations Pricing | Germantown MD"
        description="View our transparent price list for tailoring and alterations in Germantown, MD. Competitive rates for high-quality professional garment fittings."
      />
      <section className="py-20 bg-termeh-cream">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h1 className="text-5xl md:text-6xl mb-4">Investment in <span className="text-termeh-gold italic">Fit</span></h1>
            <p className="text-muted-foreground max-w-xl mx-auto">Luxury quality tailoring with transparent, competitive pricing for our DMV clients.</p>
          </div>
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
            {PRICE_CATEGORIES.map((category, idx) => (
              <div key={idx} className="bg-white p-8 shadow-sm">
                <h2 className="text-2xl font-serif mb-6 text-termeh-black border-b border-termeh-gold/20 pb-2">{category.title}</h2>
                <Table>
                  <TableBody>
                    {category.items.map((item, i) => (
                      <TableRow key={i} className="hover:bg-termeh-cream transition-colors border-b">
                        <TableCell className="font-medium py-4">{item.name}</TableCell>
                        <TableCell className="text-right py-4 text-termeh-gold font-bold">{item.price}</TableCell>
                      </TableRow>
                    ))}
                  </TableBody>
                </Table>
              </div>
            ))}
          </div>
          <div className="mt-16 bg-termeh-black text-white p-8 flex flex-col md:flex-row items-center gap-6">
            <div className="bg-termeh-gold/20 p-3 rounded-full">
              <Info className="w-8 h-8 text-termeh-gold" />
            </div>
            <div>
              <h3 className="text-xl font-serif mb-1">A Note on Final Pricing</h3>
              <p className="text-gray-400 text-sm">
                The prices listed above are baseline estimates. Final costs vary based on garment construction, fabric complexity (e.g., silk, lace, leather), and the number of layers. We provide firm quotes during your initial fitting.
              </p>
            </div>
            <div className="flex-shrink-0">
              <button className="bg-termeh-gold text-white px-6 py-3 text-sm font-bold uppercase tracking-widest hover:bg-white hover:text-black transition-all">
                Request a Quote
              </button>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}