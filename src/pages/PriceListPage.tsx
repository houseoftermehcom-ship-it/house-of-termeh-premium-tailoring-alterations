import React from 'react';
import { SEO } from '@/components/SEO';
import { Table, TableBody, TableCell, TableRow } from "@/components/ui/table";
import { Info, Sparkles, Scissors, Shirt, Zap } from 'lucide-react';
import { Link } from 'react-router-dom';
import { Button } from '@/components/ui/button';
const PRICE_CATEGORIES = [
  {
    title: "Evening Gown & Wedding Dress",
    icon: Sparkles,
    items: [
      { name: "Shorten Hem (Plain)", price: "$60 – $100" },
      { name: "Shorten Hem (Lining/Lace)", price: "$120 – $200" },
      { name: "Take In / Let Out Sides", price: "$50 – $100" },
      { name: "Take In / Reshape Bust", price: "$60 – $120" },
      { name: "Wedding: Shorten Hem (Multi-layer)", price: "$150 – $300" },
      { name: "Wedding: Take In / Let Out Sides", price: "$100 – $200" },
      { name: "Wedding: Take In / Let Out Bust", price: "$100 – $250" },
      { name: "Wedding: Bustle Dress", price: "$100 – $200" },
      { name: "Wedding: Reshape Necklines / Back", price: "$120 – $250" },
      { name: "Replace Zipper (Evening)", price: "$50 – $90" },
      { name: "Install Bust Cups", price: "$30 – $50" },
      { name: "Add Lace / Beading", price: "$100 – $500+" }
    ]
  },
  {
    title: "Pants & Trousers",
    icon: Scissors,
    items: [
      { name: "Shorten Hem (Plain)", price: "$20 – $35" },
      { name: "Shorten Hem (With Cuffs)", price: "$30 – $45" },
      { name: "Take In / Let Out Waist", price: "$30 – $50" },
      { name: "Taper Legs & Waist", price: "$35 – $60" },
      { name: "Taper Thighs", price: "$35 – $55" },
      { name: "Adjust Seat / Crotch", price: "$80 – $200" },
      { name: "Install New Zipper / Buttons", price: "$60 – $120" }
    ]
  },
  {
    title: "Blouses & Shirts",
    icon: Shirt,
    items: [
      { name: "Shorten Sleeves", price: "$20 – $40" },
      { name: "Shorten Sleeves / Waist / Bust", price: "$30 – $60" },
      { name: "Take In / Hem Waist / Bust", price: "$30 – $60" },
      { name: "Add Darts", price: "$25 – $45" },
      { name: "Shorten Hem", price: "$25 – $40" },
      { name: "Replace Buttons", price: "$15 – $25" },
      { name: "Replace / Alter Collar", price: "$40 – $70" },
      { name: "Add Lining", price: "$50 – $100" },
      { name: "Add / Remove Straps", price: "$30 – $35" }
    ]
  },
  {
    title: "Jackets & Blazers",
    icon: Zap,
    items: [
      { name: "Shorten Sleeves (Cuff)", price: "$30 – $60" },
      { name: "Shorten Sleeves (Crown)", price: "$80 – $120" },
      { name: "Take In / Let Out Sides", price: "$40 – $120" },
      { name: "Shorten Jacket Length", price: "$60 – $150" },
      { name: "Shoulder Adjustments", price: "$75 – $150" },
      { name: "Reline Jacket", price: "$120 – $250" }
    ]
  }
];
export function PriceListPage() {
  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      <SEO
        title="Tailoring & Alterations Price List | Germantown MD"
        description="Transparent luxury tailoring price ranges for wedding dresses, suits, blouses, and pants in Germantown, MD. Master craftsmanship for every garment."
      />
      <div className="py-8 md:py-10 lg:py-12">
        <div className="text-center mb-16">
          <h1 className="text-5xl md:text-6xl mb-4">Investment in <span className="text-termeh-gold italic">Fit</span></h1>
          <p className="text-muted-foreground max-w-2xl mx-auto">
            Our pricing reflects the time, precision, and expertise required to handle luxury fabrics and complex constructions.
          </p>
        </div>
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-12">
          {PRICE_CATEGORIES.map((category, idx) => (
            <div key={idx} className="bg-white p-6 md:p-8 shadow-sm border border-termeh-gold/5 flex flex-col h-full">
              <div className="flex items-center gap-4 mb-6 border-b border-termeh-gold/20 pb-4">
                <category.icon className="w-6 h-6 text-termeh-gold" />
                <h2 className="text-2xl font-serif text-termeh-black">{category.title}</h2>
              </div>
              <Table>
                <TableBody>
                  {category.items.map((item, i) => (
                    <TableRow key={i} className="hover:bg-termeh-cream/50 transition-colors border-b last:border-0 border-gray-100">
                      <TableCell className="font-medium py-4 text-termeh-black/80">{item.name}</TableCell>
                      <TableCell className="text-right py-4 text-termeh-gold font-bold whitespace-nowrap">{item.price}</TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </div>
          ))}
        </div>
        <div className="mt-16 bg-termeh-black text-white p-8 md:p-12 relative overflow-hidden group">
          <div className="absolute top-0 right-0 w-64 h-64 bg-termeh-gold/5 rounded-full -mr-32 -mt-32 transition-transform duration-1000 group-hover:scale-110"></div>
          <div className="relative z-10 flex flex-col md:flex-row items-center gap-8">
            <div className="bg-termeh-gold/20 p-4 rounded-full flex-shrink-0">
              <Info className="w-8 h-8 text-termeh-gold" />
            </div>
            <div className="flex-1 space-y-2">
              <h3 className="text-2xl font-serif text-termeh-gold">Professional Consultation</h3>
              <p className="text-gray-400 text-sm leading-relaxed max-w-3xl">
                The prices listed above are baseline ranges. Final pricing is determined by the specific complexity of your garment, including 
                <span className="text-white"> number of layers, lace/beadwork intricacy, lining type, fabric delicacy, internal structure, urgency, and overall task complexity.</span>
              </p>
            </div>
            <div className="flex-shrink-0 w-full md:w-auto">
              <Button asChild size="lg" className="w-full md:w-auto bg-termeh-gold hover:bg-white hover:text-black text-white rounded-none h-14 px-8 font-bold uppercase tracking-widest transition-all">
                <Link to="/contact">Book A Fitting</Link>
              </Button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}