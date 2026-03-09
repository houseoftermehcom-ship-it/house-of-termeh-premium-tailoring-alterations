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
    pricingFactors: ["Number of gown layers", "Lace or beadwork intricacy", "Bustle type", "Extent of resizing"],
    faqs: [
      { q: "How many fittings will I need?", a: "Typically, bridal gowns require 2-3 fittings to ensure every detail is perfect." },
      { q: "Can you resize a dress bought online?", a: "Yes, we frequently resize sample gowns or online purchases to fit perfectly." }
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
    pricingFactors: ["Sleeve construction", "Torso tapering", "Trousers seat/crotch adjustments", "Fabric type"],
    faqs: [
      { q: "Do you tailor slim-fit suits?", a: "Absolutely. We specialize in modern slim-fit tapering for a sleek appearance." },
      { q: "How long does a suit fitting take?", a: "Initial fittings typically take 15-20 minutes." }
    ]
  },
  "zipper-replacement": {
    slug: "zipper-replacement",
    title: "Zipper Replacement & Repair | Germantown MD",
    metaDescription: "Professional zipper replacement for jackets, pants, dresses, and heavy outerwear. Fast and reliable garment repair services in the DMV area.",
    h1: "Zipper Replacement & Professional Repairs",
    image: "https://images.unsplash.com/photo-1516733725897-1aa73b87c8e8?q=80&w=1200",
    content: [
      "A broken zipper doesn't mean your favorite garment is finished. We provide professional zipper replacement services for everything from delicate dresses to heavy-duty winter coats.",
      "We stock a wide variety of high-quality YKK zippers in different lengths, colors, and materials to ensure a seamless match with your original garment.",
      "Our technicians can also often repair minor slider issues without a full replacement, saving you time and cost."
    ],
    pricingFactors: ["Zipper length", "Garment material (Leather vs. Cloth)", "Invisible vs. Standard zipper", "Complexity of surrounding seams"],
    faqs: [
      { q: "Can you fix a zipper that keeps splitting?", a: "Yes, this usually requires a slider replacement or a full zipper swap." },
      { q: "Do you fix zippers on leather bags?", a: "We primarily focus on garments, but we can handle many leather bags depending on the construction." }
    ]
  },
  "coat-relining": {
    slug: "coat-relining",
    title: "Expert Coat & Jacket Relining | Germantown MD",
    metaDescription: "Extend the life of your favorite outerwear. Professional coat relining services using premium silk and acetate fabrics in the DMV area.",
    h1: "Premium Coat & Jacket Relining",
    image: "https://images.unsplash.com/photo-1551028719-00167b16eac5?q=80&w=1200",
    content: [
      "Is the exterior of your favorite coat still perfect but the interior is shredding? Our relining service can breathe new life into your beloved outerwear.",
      "We use high-quality acetate, Bemberg, or silk linings that are durable yet luxurious against the skin. You can even choose a custom color or pattern to personalize your jacket.",
      "The process involves carefully removing the old lining and using it as a pattern to create a bespoke new interior for a perfect fit."
    ],
    pricingFactors: ["Length of coat", "Presence of interior pockets", "Lining material chosen", "Complexity of sleeves"],
    faqs: [
      { q: "How long does relining take?", a: "Relining is a meticulous process that typically takes 2-3 weeks." },
      { q: "Can you add insulation?", a: "Yes, we can add a thin layer of thermal interlining during the relining process." }
    ]
  },
  "uniform-alterations": {
    slug: "uniform-alterations",
    title: "Military & Professional Uniform Alterations | Germantown",
    metaDescription: "Expert alterations for military, police, and medical uniforms. Precise patch sewing and fitting to regulation standards in Montgomery County.",
    h1: "Uniform & Professional Gear Tailoring",
    image: "https://images.unsplash.com/photo-1594932224828-b4b059b6f68d?q=80&w=1200",
    content: [
      "We provide precision alterations for military service members, law enforcement, and medical professionals. We understand the importance of strict regulation adherence.",
      "From sewing on patches and insignias to tapering tactical pants and shirts, our services ensure you look sharp and professional while on duty.",
      "We offer priority turnaround for active-duty personnel and first responders to ensure you are never without your essential gear."
    ],
    pricingFactors: ["Number of patches", "Material thickness", "Regulation complexity", "Urgency"],
    faqs: [
      { q: "Do you sew patches while I wait?", a: "Simple patches can sometimes be done quickly, but we usually require a 24-48 hour turnaround." },
      { q: "Do you handle dress uniforms?", a: "Yes, we are highly experienced with formal military dress uniforms." }
    ]
  },
  "curtains-drapes-alterations": {
    slug: "curtains-drapes-alterations",
    title: "Custom Curtain & Drapery Hemming | Germantown MD",
    metaDescription: "Professional home decor alterations. Shorten curtains, drapes, and linens to fit your space perfectly. Serving the DMV area.",
    h1: "Curtain, Drapery & Home Decor Alterations",
    image: "https://images.unsplash.com/photo-1513519245088-0e12902e35ca?q=80&w=1200",
    content: [
      "Off-the-shelf window treatments rarely fit a home's unique dimensions perfectly. We offer professional hemming services for curtains, drapes, and other home linens.",
      "Whether it's heavy velvet drapes or delicate sheer panels, we use industrial equipment to ensure perfectly straight, clean hems that elevate your interior design.",
      "We can also adjust rod pockets and add weighted tapes to ensure your window treatments hang beautifully."
    ],
    pricingFactors: ["Width of panels", "Fabric weight", "Lined vs. Unlined", "Number of panels"],
    faqs: [
      { q: "Do I need to wash them first?", a: "We recommend cleaning them if they are old, to ensure they have already 'shrunk' before we hem." },
      { q: "Can you make pillows from leftover fabric?", a: "Yes, we can often create matching throw pillows from the remnants." }
    ]
  },
  "vintage-restoration": {
    slug: "vintage-restoration",
    title: "Vintage Clothing Restoration & Fitting | Germantown MD",
    metaDescription: "Restore your vintage finds to their former glory. Expert repairs, resizing, and delicate fabric restoration in the DMV area.",
    h1: "Vintage Garment Restoration & Modern Fitting",
    image: "https://images.unsplash.com/photo-1542272604-787c3835535d?q=80&w=1200",
    content: [
      "Vintage garments often have superior construction but outdated fits or damaged fibers. We specialize in delicately restoring and resizing heritage pieces.",
      "Our tailors understand the unique construction techniques of past decades, allowing us to modify vintage dresses and suits while preserving their historical integrity.",
      "We can repair seams, replace period-accurate closures, and modernize silhouettes for a look that is truly one-of-a-kind."
    ],
    pricingFactors: ["Age and fragility of fabric", "Construction complexity", "Availability of period-accurate materials", "Extent of restoration needed"],
    faqs: [
      { q: "Is vintage fabric too fragile to alter?", a: "We will inspect the garment first. If the fibers are 'dry rot', we may advise against it." },
      { q: "Can you make a 1950s dress fit a modern size?", a: "Often yes, by using clever seam allowances or matching fabric inserts." }
    ]
  },
  "skirt-alterations": {
    slug: "skirt-alterations",
    title: "Professional Skirt Hemming & Fitting | Germantown MD",
    metaDescription: "Expert skirt alterations, from simple hems to complex waist adjustments and relining. Precision tailoring for all skirt styles.",
    h1: "Skirt Hemming & Precision Fitting",
    image: "https://images.unsplash.com/photo-1583496661160-fb5886a0aaaa?q=80&w=1200",
    content: [
      "From professional pencil skirts to flowing maxi dresses, the right length is crucial for a balanced silhouette. We provide expert hemming for all skirt types.",
      "We also specialize in waist and hip adjustments, ensuring your skirts sit perfectly at your natural waistline without pulling or sagging.",
      "For lined or pleated skirts, our master tailors ensure that the original design intent is maintained throughout the alteration process."
    ],
    pricingFactors: ["Hem circumference", "Lined vs. Unlined", "Pleats or ruffles", "Waistband construction"],
    faqs: [
      { q: "Can you shorten a pleated skirt?", a: "Yes, but it is a complex process often requiring work from the waistband to preserve the pleat pattern." },
      { q: "Can you add pockets to a skirt?", a: "In most cases, yes, if there is enough seam allowance." }
    ]
  },
  "shirt-blouse-fittings": {
    slug: "shirt-blouse-fittings",
    title: "Shirt & Blouse Tailoring | Professional Fitting MD",
    metaDescription: "Achieve the perfect professional look. Expert shirt tapering, sleeve shortening, and blouse adjustments in Germantown.",
    h1: "Shirt, Blouse & Professional Top Tailoring",
    image: "https://images.unsplash.com/photo-1598033129183-c4f50c7176c8?q=80&w=1200",
    content: [
      "Standard shirt sizes rarely fit every body type perfectly. We offer professional tapering and darting to create a custom, polished appearance.",
      "We can shorten sleeves while maintaining original cuff details, adjust collar sizes, and modify hems for shirts intended to be worn tucked or untucked.",
      "For blouses made of delicate silks or chiffons, our studio uses specialized needles to ensure no snags or visible seam pulling occurs."
    ],
    pricingFactors: ["Fabric type", "Number of darts added", "Sleeve cuff complexity", "Button replacements"],
    faqs: [
      { q: "Can you fix 'gaping' buttons on a blouse?", a: "Yes, we can add hidden snaps or strategically placed darts to resolve this." },
      { q: "Can you turn long sleeves into short sleeves?", a: "Absolutely, we can hem sleeves to any length you prefer." }
    ]
  },
  "general-resizing": {
    slug: "general-resizing",
    title: "Professional Garment Resizing | Germantown DMV",
    metaDescription: "Expertly take in or let out any garment. Professional resizing for weight loss or vintage finds in Montgomery County.",
    h1: "Comprehensive Garment Resizing & Alterations",
    image: "https://images.unsplash.com/photo-1516733725897-1aa73b87c8e8?q=80&w=1200",
    content: [
      "If your wardrobe no longer fits due to lifestyle changes or you've found a 'must-have' item that's the wrong size, our resizing service is the solution.",
      "We can expertly 'take in' garments by multiple sizes while maintaining their original proportions and design lines.",
      "While 'letting out' depends on available seam allowance, we are skilled at identifying how to maximize every millimeter of fabric for a more comfortable fit."
    ],
    pricingFactors: ["Number of sizes changed", "Internal structure/boning", "Fabric type", "Seam complexity"],
    faqs: [
      { q: "How many sizes can you take a coat in?", a: "Usually up to 2 sizes before the pockets and shoulders begin to look out of proportion." },
      { q: "Is it expensive to resize a whole wardrobe?", a: "We offer consultations to prioritize pieces that will give you the most value." }
    ]
  },
  "leather-jacket-repairs": {
    slug: "leather-jacket-repairs",
    title: "Professional Leather & Suede Alterations Germantown",
    metaDescription: "Expert leather jacket resizing, zipper replacements, and suede repairs. Specialized tailoring for heavy outerwear in the DMV area.",
    h1: "Leather & Outerwear Specialist",
    image: "https://images.unsplash.com/photo-1551028719-00167b16eac5?q=80&w=1200",
    content: [
      "Leather and suede require a level of expertise beyond standard fabric tailoring. We use industrial machinery and specialized techniques for these materials.",
      "We can resize leather jackets, replace heavy-duty zippers, and even repair tears or replace linings while preserving the integrity of the material.",
      "Whether it's a classic biker jacket or a luxury suede coat, we ensure the new seams are as strong and beautiful as the originals."
    ],
    pricingFactors: ["Leather thickness", "Hardware type", "Seam complexity", "Lining replacement"],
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
      "Don't settle for a generic hem on your favorite pair of designer jeans. We specialize in 'Original Hem' services that preserve the distressed look.",
      "In addition to hemming, we offer precision tapering to transform straight-leg jeans into custom slim fits that complement your body type.",
      "We also provide 'darning' services to repair holes and reinforce worn areas, extending the life of your premium denim."
    ],
    pricingFactors: ["Standard vs. Original hem", "Full leg tapering", "Reinforcing distressed areas", "Waist adjustments"],
    faqs: [
      { q: "What is an 'Original Hem'?", a: "We reattach the factory hem so you keep the original wash and stitching look." },
      { q: "Can you fix the inner thigh?", a: "Yes, we use a darning technique to reinforce and repair that area." }
    ]
  },
  "prom-evening-wear": {
    slug: "prom-evening-wear",
    title: "Prom & Evening Gown Alterations | DMV Area",
    metaDescription: "Ensure your evening wear fits perfectly for your next gala or prom. Expert adjustments for gowns in Germantown.",
    h1: "Prom & Evening Gown Fittings",
    image: "https://images.unsplash.com/photo-1566174053879-31528523f8ae?q=80&w=1200",
    content: [
      "Whether it's a high school prom or a charity gala, your evening wear should make a statement. We provide precision alterations for all types of formal gowns.",
      "Delicate evening fabrics often require specialized needles. Our studio is equipped to handle everything from heavy velvet to lightweight chiffon.",
      "We help you find the perfect length for your heels and adjust bodices to provide necessary support and comfort."
    ],
    pricingFactors: ["Fabric type", "Multi-layer hemming", "Adding/removing straps", "Boning adjustments"],
    faqs: [
      { q: "Should I bring my shoes?", a: "Yes, always bring the exact shoes you plan to wear with the garment." },
      { q: "Can you add a slit?", a: "In most cases, yes, we can professionally add or adjust a leg slit." }
    ]
  },
  "emergency-rush-services": {
    slug: "emergency-rush-services",
    title: "Same-Day & Rush Alterations | Germantown MD",
    metaDescription: "Urgent tailoring needs met with priority turnaround. Same-day or next-day rush services available for event emergencies in the DMV.",
    h1: "Emergency & Rush Tailoring Services",
    image: "https://images.unsplash.com/photo-1517677208171-0bc6725a3e60?q=80&w=1200",
    content: [
      "Last-minute event? Wardrobe malfunction? We offer priority rush services for those moments when time is of the essence.",
      "Depending on the complexity, we can offer same-day or 24-hour turnaround on hems, zipper repairs, and basic fittings to ensure you don't miss your event.",
      "Our master tailors prioritize these requests to provide the same high level of craftsmanship under tight deadlines."
    ],
    pricingFactors: ["Turnaround time required", "Task complexity", "Current studio volume", "Material difficulty"],
    faqs: [
      { q: "Is there an extra fee for rush?", a: "Yes, rush services incur a premium fee starting at 25% depending on the timeline." },
      { q: "Can you do a same-day bridal hem?", a: "This depends on the dress complexity; please call us immediately to check availability." }
    ]
  }
};