export interface ServiceContent {
  slug: string;
  title: string;
  metaDescription: string;
  h1: string;
  content: string[];
  pricingFactors: string[];
  faqs: { q: string; a: string }[];
  image: string;
}
export const SERVICES_CONTENT: Record<string, ServiceContent> = {
  "wedding-dress-alterations": {
    slug: "wedding-dress-alterations",
    title: "Expert Wedding Dress Alterations Germantown MD",
    metaDescription: "Master bridal tailor in Germantown offering bespoke wedding dress alterations, bustles, resizing, and custom modifications for the perfect fit.",
    h1: "Bridal & Wedding Dress Alterations",
    image: "https://images.unsplash.com/photo-1549419229-aa4407886a11?q=80&w=1200",
    content: [
      "Your wedding day is one of the most important moments of your life, and your gown should be nothing short of perfect. At House of Termeh, we specialize in high-end bridal alterations that ensure your dress fits your unique silhouette flawlessly.",
      "Our master tailors handle delicate fabrics including silk, lace, organza, and intricate beadwork with surgical precision. Whether you need a simple hem, a complex bustle, or a complete resizing, we bring over 25 years of expertise to every stitch.",
      "We recommend starting your bridal alterations 2-3 months before your wedding date to allow for multiple fittings and ensure total perfection."
    ],
    pricingFactors: [
      "Number of gown layers (tulle, silk, lining)",
      "Intricacy of lace or beadwork that must be moved",
      "Type of bustle required (French, American, or Ballroom)",
      "Extent of resizing (taking in or letting out multiple sizes)"
    ],
    faqs: [
      { q: "How many fittings will I need?", a: "Typically, bridal gowns require 2-3 fittings to ensure every detail is perfect." },
      { q: "Can you resize a dress I bought online?", a: "Yes, we frequently resize sample gowns or online purchases to fit perfectly." }
    ]
  },
  "suit-tailoring": {
    slug: "suit-tailoring",
    title: "Bespoke Suit Tailoring & Fitting | Germantown MD",
    metaDescription: "Professional suit alterations in Germantown. Custom fittings for jackets, trousers, and shirts to achieve a sharp, modern silhouette.",
    h1: "Menswear & Professional Suit Tailoring",
    image: "https://images.unsplash.com/photo-1593032465175-481ac7f401a0?q=80&w=1200",
    content: [
      "A well-tailored suit is the hallmark of a professional wardrobe. House of Termeh provides expert suit tailoring that transforms off-the-rack garments into bespoke-quality attire.",
      "From modern tapering of trouser legs to shortening jacket sleeves with functional vents, our tailors understand the nuances of classic and contemporary menswear.",
      "We also specialize in shoulder adjustments and chest tapering to ensure your suit jacket provides a sharp, powerful silhouette without sacrificing comfort."
    ],
    pricingFactors: [
      "Shortening sleeves with or without vents",
      "Tapering jacket through the torso",
      "Waist and seat adjustments for trousers",
      "Original hem vs. blind stitch hem"
    ],
    faqs: [
      { q: "Do you tailor slim-fit suits?", a: "Absolutely. We specialize in modern slim-fit tapering for a sleek appearance." },
      { q: "How long does a suit fitting take?", a: "Initial fittings typically take 15-20 minutes." }
    ]
  },
  "prom-evening-wear": {
    slug: "prom-evening-wear",
    title: "Prom & Evening Gown Alterations | DMV Area",
    metaDescription: "Ensure your evening wear fits perfectly for your next gala or prom. Expert adjustments for gowns, cocktail dresses, and formal attire in Germantown.",
    h1: "Prom & Evening Gown Fittings",
    image: "https://images.unsplash.com/photo-1566174053879-31528523f8ae?q=80&w=1200",
    content: [
      "Whether it's a high school prom, a charity gala, or a black-tie wedding, your evening wear should make a statement. We provide precision alterations for all types of formal gowns.",
      "Delicate evening fabrics often require specialized needles and techniques. Our studio is equipped to handle everything from heavy velvet to lightweight chiffon.",
      "We help you find the perfect length for your heels and adjust bodices to provide the necessary support and comfort for an entire night of celebration."
    ],
    pricingFactors: [
      "Garment fabric (sequins, silk, satin)",
      "Hemming multi-layer skirts",
      "Adding or removing straps and sleeves",
      "Bodice structure and boning adjustments"
    ],
    faqs: [
      { q: "Should I bring my shoes to the fitting?", a: "Yes, always bring the exact shoes you plan to wear with the garment." },
      { q: "Can you add a slit to my dress?", a: "In most cases, yes, we can professionally add or adjust a leg slit." }
    ]
  },
  "leather-jacket-repairs": {
    slug: "leather-jacket-repairs",
    title: "Professional Leather & Suede Alterations Germantown",
    metaDescription: "Expert leather jacket resizing, zipper replacements, and suede repairs. Specialized tailoring for heavy outerwear and high-end leather goods.",
    h1: "Leather & Outerwear Specialist",
    image: "https://images.unsplash.com/photo-1551028719-00167b16eac5?q=80&w=1200",
    content: [
      "Leather and suede require a level of expertise beyond standard fabric tailoring. At House of Termeh, we utilize industrial machinery and specialized techniques to work with these challenging materials.",
      "We can resize leather jackets, replace heavy-duty zippers, and even repair tears or replace linings. Our goal is to preserve the integrity and style of your high-end leather investments.",
      "Whether it's a classic biker jacket or a luxury suede coat, we ensure the new seams are as strong and beautiful as the originals."
    ],
    pricingFactors: [
      "Thickness and type of leather",
      "Hardware replacement (zippers, snaps, buckles)",
      "Seam complexity and pocket locations",
      "Lining replacement requirements"
    ],
    faqs: [
      { q: "Can you make a leather jacket smaller?", a: "Yes, we can take in the sides and sleeves of most leather jackets." },
      { q: "Do you fix leather motorcycle gear?", a: "Yes, we handle heavy-duty leather repairs for safety gear." }
    ]
  },
  "jean-hemming": {
    slug: "jean-hemming",
    title: "Original Hem & Denim Alterations | Germantown MD",
    metaDescription: "Keep the original look of your premium denim. Expert jean hemming, tapering, and repair services in the DMV area.",
    h1: "Expert Denim & Jean Tailoring",
    image: "https://images.unsplash.com/photo-1542272604-787c3835535d?q=80&w=1200",
    content: [
      "Don't settle for a generic hem on your favorite pair of designer jeans. We specialize in 'Original Hem' services that preserve the distressed look and heavy stitching of the factory finish.",
      "In addition to hemming, we offer precision tapering to transform straight-leg jeans into custom slim or skinny fits that complement your body type.",
      "We also provide 'darning' services to repair holes and reinforce worn areas, extending the life of your premium denim."
    ],
    pricingFactors: [
      "Standard hem vs. Original hem",
      "Tapering from the knee down vs. full leg",
      "Reinforcing distressed areas",
      "Waist adjustments"
    ],
    faqs: [
      { q: "What is an 'Original Hem'?", a: "We cut the factory hem off and reattach it so you keep the original wash and stitching look." },
      { q: "Can you fix the inner thigh of my jeans?", a: "Yes, we use a darning technique to reinforce and repair that area." }
    ]
  }
};