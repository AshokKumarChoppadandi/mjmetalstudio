/* ===== EDIT YOUR DETAILS HERE ===== */
window.SITE = {
  brand: "M J Metal Studio",
  whatsapp: "916300463925",              // country code + number, digits only
  email: "hello@mjmetalstudio.com",
  website: "https://www.mjmetalstudio.com",
  instagram: "https://www.instagram.com/mjmetalstudio/",
  customOrder: "https://mjmetalstudio.com/pages/custom-order",

  /* Home / Business modes. "hide" lists brochure page numbers to skip in that mode. */
  modes: {
    all:      { label: "All pages", hide: [],     cta: "Get a quote",
                subject: "Quote request" },
    home:     { label: "Home",      hide: [8],    cta: "Get a quote",
                subject: "Quote request",
                quote: "Hi M J Metal Studio, I'm interested in a personalised metal print for my home. I was viewing page {n} ({title}) of your brochure." },
    business: { label: "Business",  hide: [6, 7], cta: "Request a consultation",
                subject: "Trade consultation",
                quote: "Hi M J Metal Studio, I'd like to discuss a business project and request a trade consultation. I was viewing page {n} ({title}) of your brochure." }
  },
  quoteMessage: "Hi M J Metal Studio, I'm interested in a quote. I was viewing page {n} ({title}) of your brochure.",

  /* Size panel (page 10). Text comes from the brochure. */
  sizes: {
    "8x12":  ["8 × 12", "Desk & Gift"],
    "12x18": ["12 × 18", "Small Spaces"],
    "16x24": ["16 × 24", "Living Rooms"],
    "20x30": ["20 × 30", "Feature Walls"],
    "24x36": ["24 × 36", "Statement Pieces"],
    "30x40": ["30 × 40", "Grand Feature Walls"]
  },
  finish: {
    gloss: { name: "Gloss", tag: "Vibrant & rich" },
    matte: { name: "Matte", tag: "Subtle & refined" }
  },

  /* Hotspot boxes are [left, top, right, bottom] measured on a 924 x 1308 page.
     Actions: whatsapp | email | url | size | finish */
  ref: [924, 1308],
  pages: [
    { title: "Front Cover" },
    { title: "Your Story" },
    { title: "The Material" },
    { title: "The Difference" },
    { title: "Product Collections" },
    { title: "Personalised Prints", hotspots: [
      { box: [70, 1060, 172, 1157], label: "Start your custom order",
        act: { t: "url", href: "{customOrder}" } },
      { box: [70, 1166, 276, 1202], label: "Start your custom order",
        act: { t: "url", href: "{customOrder}" } },
      { box: [74, 1026, 392, 1050], label: "Claim your free image quality assessment on WhatsApp",
        act: { t: "whatsapp", text: "Hi M J Metal Studio, I'd like to claim the complimentary image quality assessment." } }
    ]},
    { title: "Luxury Home Decor" },
    { title: "Corporate & Business", hotspots: [
      { box: [549, 1090, 742, 1114], label: "Request a trade consultation",
        act: { t: "whatsapp", text: "Hi M J Metal Studio, I'd like to request a trade consultation." } },
      { box: [549, 1134, 800, 1154], label: "Chat on WhatsApp",
        act: { t: "whatsapp", text: "Hi M J Metal Studio, I'd like to discuss a business project." } },
      { box: [549, 1155, 800, 1175], label: "Send an email",
        act: { t: "email", subject: "Trade consultation", text: "Hi M J Metal Studio, I'd like to discuss a business project." } }
    ]},
    { title: "Craftsmanship" },
    { title: "Sizes & Configurations", hotspots: [
      { box: [70, 358, 487, 400],  label: "8 × 12 inches",  act: { t: "size", k: "8x12" } },
      { box: [70, 418, 487, 460],  label: "12 × 18 inches", act: { t: "size", k: "12x18" } },
      { box: [70, 483, 487, 525],  label: "16 × 24 inches", act: { t: "size", k: "16x24" } },
      { box: [70, 548, 487, 590],  label: "20 × 30 inches", act: { t: "size", k: "20x30" } },
      { box: [70, 613, 487, 655],  label: "24 × 36 inches", act: { t: "size", k: "24x36" } },
      { box: [70, 676, 487, 718],  label: "30 × 40 inches", act: { t: "size", k: "30x40" } },
      { box: [498, 360, 924, 727], label: "Compare Gloss and Matte", act: { t: "finish" } },
      { box: [256, 915, 327, 1052], label: "16 × 24 inches", act: { t: "size", k: "16x24" } },
      { box: [400, 890, 523, 1062], label: "20 × 30 inches", act: { t: "size", k: "20x30" } },
      { box: [572, 862, 720, 1064], label: "24 × 36 inches", act: { t: "size", k: "24x36" } }
    ]},
    { title: "Why M J Metal Studio" },
    { title: "Back Cover", hotspots: [
      { box: [96, 668, 362, 828], label: "Chat on WhatsApp",
        act: { t: "whatsapp", text: "Hi M J Metal Studio, I'd like to start a custom order." } },
      { box: [538, 668, 842, 828], label: "Open our Instagram", act: { t: "url", href: "{instagram}" } },
      { box: [290, 916, 552, 940], label: "Send an email", act: { t: "email", subject: "Enquiry", text: "Hi M J Metal Studio," } },
      { box: [578, 916, 834, 940], label: "Visit our website", act: { t: "url", href: "{website}" } }
    ]}
  ]
};
