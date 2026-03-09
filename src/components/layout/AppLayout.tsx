import React, { useEffect, useState } from "react";
import { Link, useLocation } from "react-router-dom";
import { cn } from "@/lib/utils";
import { Phone, Mail, MapPin, Instagram, Facebook, Menu } from "lucide-react";
import {
  Sheet,
  SheetContent,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
  SheetDescription,
} from "@/components/ui/sheet";
interface AppLayoutProps {
  children: React.ReactNode;
}
const NAV_LINKS = [
  { name: "Home", href: "/" },
  { name: "Services", href: "/services" },
  { name: "Price List", href: "/price-list" },
  { name: "Contact", href: "/contact" },
];
function ScrollToTop() {
  const { pathname } = useLocation();
  useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);
  return null;
}
export function AppLayout({ children }: AppLayoutProps) {
  const { pathname } = useLocation();
  const [isOpen, setIsOpen] = useState(false);
  return (
    <div className="flex min-h-screen flex-col bg-termeh-cream/20">
      <ScrollToTop />
      <header className="sticky top-0 z-50 w-full border-b bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
        <nav className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-20 flex items-center justify-between">
          <Link to="/" className="flex flex-col items-center">
            <span className="text-xl md:text-2xl font-serif font-bold tracking-tight text-termeh-black leading-none uppercase">HOUSE OF TERMEH</span>
            <span className="text-[8px] md:text-[10px] tracking-[0.3em] text-termeh-gold font-medium uppercase mt-1">Bespoke Tailoring</span>
          </Link>
          {/* Desktop Navigation */}
          <div className="hidden md:flex space-x-8">
            {NAV_LINKS.map((link) => (
              <Link
                key={link.href}
                to={link.href}
                className={cn(
                  "text-sm font-medium transition-colors hover:text-termeh-gold",
                  pathname === link.href ? "text-termeh-gold" : "text-muted-foreground"
                )}
              >
                {link.name}
              </Link>
            ))}
          </div>
          <div className="flex items-center gap-4">
            <Link
              to="/contact"
              className="hidden md:inline-flex items-center justify-center px-5 py-2 border border-termeh-gold text-sm font-bold uppercase tracking-widest text-termeh-gold hover:bg-termeh-gold hover:text-white transition-all rounded-none"
            >
              Book Fitting
            </Link>
            {/* Mobile Navigation Sheet */}
            <div className="md:hidden">
              <Sheet open={isOpen} onOpenChange={setIsOpen}>
                <SheetTrigger asChild>
                  <button className="p-2 text-termeh-black hover:text-termeh-gold transition-colors focus:outline-none" aria-label="Toggle Menu">
                    <Menu className="h-6 w-6" />
                  </button>
                </SheetTrigger>
                <SheetContent side="right" className="w-[80vw] max-w-[350px] bg-termeh-cream p-0">
                  <SheetHeader className="p-6 border-b border-termeh-gold/10 text-left">
                    <SheetTitle className="font-serif text-2xl text-termeh-black">HOUSE OF TERMEH</SheetTitle>
                    <SheetDescription className="text-termeh-gold uppercase tracking-widest text-[9px] font-bold">
                      Germantown's Luxury Master Tailors
                    </SheetDescription>
                  </SheetHeader>
                  <div className="flex flex-col p-6 space-y-6">
                    {NAV_LINKS.map((link) => (
                      <Link
                        key={link.href}
                        to={link.href}
                        onClick={() => setIsOpen(false)}
                        className={cn(
                          "text-xl font-serif py-2 border-b border-transparent transition-all",
                          pathname === link.href ? "text-termeh-gold border-termeh-gold/20" : "text-termeh-black"
                        )}
                      >
                        {link.name}
                      </Link>
                    ))}
                    <div className="pt-6">
                      <Link
                        to="/contact"
                        onClick={() => setIsOpen(false)}
                        className="flex items-center justify-center w-full py-4 bg-termeh-black text-white font-bold uppercase tracking-[0.2em] text-xs hover:bg-termeh-gold transition-all"
                      >
                        Schedule Your Fitting
                      </Link>
                    </div>
                    <div className="pt-10 space-y-6">
                      <div className="space-y-1">
                        <p className="text-[10px] uppercase tracking-widest text-muted-foreground font-bold">Studio Location</p>
                        <p className="text-sm text-termeh-black leading-relaxed">
                          13011 Rosebay Dr,<br />Germantown, MD 20874
                        </p>
                      </div>
                      <div className="space-y-1">
                        <p className="text-[10px] uppercase tracking-widest text-muted-foreground font-bold">Direct Line</p>
                        <a href="tel:2405550123" className="text-lg text-termeh-black font-serif">(240) 555-0123</a>
                      </div>
                    </div>
                  </div>
                </SheetContent>
              </Sheet>
            </div>
          </div>
        </nav>
      </header>
      <main className="flex-1">
        {children}
      </main>
      <footer className="bg-termeh-black text-white pt-16 pb-8">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 border-b border-white/10 pb-12">
            <div className="space-y-6">
              <h3 className="font-serif text-2xl text-termeh-gold">House of Termeh</h3>
              <p className="text-sm text-gray-400 leading-relaxed max-w-xs">
                Germantown's premier destination for high-end tailoring. Serving Montgomery County with expert alterations and bridal services since 1998.
              </p>
              <div className="flex gap-4">
                <a href="#" className="w-10 h-10 rounded-full border border-white/10 flex items-center justify-center hover:bg-termeh-gold hover:text-white transition-all"><Instagram className="w-5 h-5" /></a>
                <a href="#" className="w-10 h-10 rounded-full border border-white/10 flex items-center justify-center hover:bg-termeh-gold hover:text-white transition-all"><Facebook className="w-5 h-5" /></a>
              </div>
            </div>
            <div className="space-y-4">
              <h4 className="text-sm font-bold uppercase tracking-widest text-termeh-gold">Quick Links</h4>
              <ul className="space-y-2 text-sm text-gray-400">
                <li><Link to="/services" className="hover:text-termeh-gold transition-colors">Our Services</Link></li>
                <li><Link to="/price-list" className="hover:text-termeh-gold transition-colors">Pricing Guide</Link></li>
                <li><Link to="/service-areas" className="hover:text-termeh-gold transition-colors">Service Areas</Link></li>
                <li><Link to="/faq" className="hover:text-termeh-gold transition-colors">FAQs</Link></li>
                <li><Link to="/contact" className="hover:text-termeh-gold transition-colors">Book Fitting</Link></li>
              </ul>
            </div>
            <div className="space-y-4">
              <h4 className="text-sm font-bold uppercase tracking-widest text-termeh-gold">Our Location</h4>
              <ul className="space-y-4 text-sm text-gray-400">
                <li className="flex items-start gap-3">
                  <MapPin className="w-5 h-5 text-termeh-gold flex-shrink-0 mt-0.5" />
                  <span>13011 Rosebay Dr,<br />Germantown, MD 20874</span>
                </li>
                <li className="flex items-center gap-3">
                  <Phone className="w-5 h-5 text-termeh-gold flex-shrink-0" />
                  <a href="tel:2405550123" className="hover:text-white transition-colors">(240) 555-0123</a>
                </li>
                <li className="flex items-center gap-3">
                  <Mail className="w-5 h-5 text-termeh-gold flex-shrink-0" />
                  <a href="mailto:info@houseoftermeh.com" className="hover:text-white transition-colors">info@houseoftermeh.com</a>
                </li>
              </ul>
            </div>
            <div className="space-y-4">
              <h4 className="text-sm font-bold uppercase tracking-widest text-termeh-gold">Expertise</h4>
              <ul className="grid grid-cols-1 gap-2 text-sm text-gray-400">
                <li><Link to="/services/wedding-dress-alterations" className="hover:text-termeh-gold transition-colors">Bridal Restoration</Link></li>
                <li><Link to="/services/suit-tailoring" className="hover:text-termeh-gold transition-colors">Bespoke Suit Fittings</Link></li>
                <li><Link to="/services/skirt-alterations" className="hover:text-termeh-gold transition-colors">Skirt & Dress Hemming</Link></li>
                <li><Link to="/services/uniform-alterations" className="hover:text-termeh-gold transition-colors">Uniform Specialist</Link></li>
                <li><Link to="/services/leather-jacket-repairs" className="hover:text-termeh-gold transition-colors">Leather & Outerwear</Link></li>
              </ul>
            </div>
          </div>
          <div className="pt-8 flex flex-col md:flex-row justify-between items-center gap-4 text-[10px] md:text-xs text-gray-500 uppercase tracking-[0.2em]">
            <p>© {new Date().getFullYear()} House of Termeh. Quality Guaranteed.</p>
            <div className="flex gap-6">
              <Link to="/service-areas" className="hover:text-white transition-colors">Germantown • Rockville • Bethesda • Gaithersburg</Link>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}