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


  /* Text shown in the comparison and craftsmanship panels (from the brochure). */
  compare: {
    cols: ["Traditional frame", "Canvas", "Acrylic", "ChromaLuxe metal print"],
    rows: [
      ["Longevity", "Fades over time", "Can sag", "Can yellow / scratch", "Designed for lasting visual impact"],
      ["Moisture", "Sensitive", "Difficult to clean", "Moisture-sealed face", "Water-resistant"],
      ["Clarity", "Glass reflections", "Texture hides detail", "High-gloss 3D depth", "HD quality"],
      ["Weight", "Heavy", "Medium", "Very heavy", "Lightweight"],
      ["Placement versatility", "Dry indoor rooms", "Indoors / low humidity", "Indoors", "Versatile display applications"]
    ],
    quote: "An extraordinary surface for the images that matter."
  },
  steps: [
    ["Image Assessment", "Your image is assessed for quality, composition and print suitability."],
    ["Colour Enhancement", "Colour and tonal detail are prepared for a vivid aluminium presentation."],
    ["Precision Printing", "The image is printed with specialist sublimation technology."],
    ["Heat Infusion", "The image is infused into the coated aluminium surface under heat."],
    ["Quality Inspection", "Every finished piece is checked for colour, sharpness and finish."],
    ["Packaging & Delivery", "Your metal print is prepared in secure luxury packaging for shipment."]
  ],
  /* Hotspot boxes are [left, top, right, bottom] measured on a 924 x 1308 page.
     Actions: whatsapp | email | url | size | finish */
  ref: [924, 1308],
  pages: [
    { title: "Front Cover" },
    { title: "Your Story" },
    { title: "The Material" },
    { title: "The Difference", hotspots: [
      { box: [66, 540, 858, 600], label: "Compare: Longevity", act: {"t": "compare", "k": 0} },
      { box: [66, 600, 858, 660], label: "Compare: Moisture", act: {"t": "compare", "k": 1} },
      { box: [66, 660, 858, 727], label: "Compare: Clarity", act: {"t": "compare", "k": 2} },
      { box: [66, 727, 858, 793], label: "Compare: Weight", act: {"t": "compare", "k": 3} },
      { box: [66, 793, 858, 866], label: "Compare: Placement versatility", act: {"t": "compare", "k": 4} }
    ]},
    { title: "Product Collections", hotspots: [
      { box: [72, 323, 450, 672], label: "Personalised", act: {"t": "enquire", "title": "Personalised", "sub": "Family • Weddings • Milestones", "what": "a personalised metal print", "url": "{customOrder}", "urlLabel": "Open the custom order page"} },
      { box: [515, 137, 840, 672], label: "Curated Art", act: {"t": "enquire", "title": "Curated Art", "sub": "Portrait • Modern • Contemporary", "what": "a print from the Curated Art collection"} },
      { box: [72, 730, 450, 1202], label: "Wildlife Majesty", act: {"t": "enquire", "title": "Wildlife Majesty", "sub": "Nature • Wildlife • Landscapes", "what": "a print from the Wildlife Majesty collection"} },
      { box: [483, 822, 876, 1202], label: "Corporate", act: {"t": "enquire", "title": "Corporate", "sub": "Offices • Hospitality • Commercial décor", "what": "corporate artwork for my business"} }
    ]},
    { title: "Personalised Prints", hotspots: [
      { box: [70, 1060, 172, 1157], label: "Start your custom order",
        act: { t: "url", href: "{customOrder}" } },
      { box: [70, 1166, 276, 1202], label: "Start your custom order",
        act: { t: "url", href: "{customOrder}" } },
      { box: [74, 1026, 392, 1050], label: "Claim your free image quality assessment on WhatsApp",
        act: { t: "whatsapp", text: "Hi M J Metal Studio, I'd like to claim the complimentary image quality assessment." } }
    ]},
    { title: "Luxury Home Decor", hotspots: [
      { box: [0, 331, 924, 810], label: "Living Rooms: view larger", act: {"t": "photo", "src": "images/rooms/hero.webp", "title": "Living Rooms", "what": "a metal print for my living room"} },
      { box: [66, 830, 327, 1092], label: "Hallways: view larger", act: {"t": "photo", "src": "images/rooms/tiger.webp", "title": "Hallways", "what": "a metal print for my hallway"} },
      { box: [335, 830, 590, 1092], label: "Bedrooms: view larger", act: {"t": "photo", "src": "images/rooms/bedroom.webp", "title": "Bedrooms", "what": "a metal print for my bedroom"} },
      { box: [597, 830, 858, 1092], label: "Luxury Villas: view larger", act: {"t": "photo", "src": "images/rooms/office.webp", "title": "Luxury Villas", "what": "a metal print for my luxury villa"} },
      { box: [84, 1118, 204, 1146], label: "Living Rooms", act: {"t": "enquire", "title": "Living Rooms", "sub": "Find the right artwork for your space.", "what": "a print for my living room"} },
      { box: [259, 1118, 352, 1146], label: "Hallways", act: {"t": "enquire", "title": "Hallways", "sub": "Find the right artwork for your space.", "what": "a print for my hallway"} },
      { box: [403, 1118, 500, 1146], label: "Bedrooms", act: {"t": "enquire", "title": "Bedrooms", "sub": "Find the right artwork for your space.", "what": "a print for my bedroom"} },
      { box: [540, 1118, 665, 1146], label: "Luxury Villas", act: {"t": "enquire", "title": "Luxury Villas", "sub": "Find the right artwork for your space.", "what": "artwork for my luxury villa"} },
      { box: [709, 1118, 829, 1146], label: "Home Offices", act: {"t": "enquire", "title": "Home Offices", "sub": "Find the right artwork for your space.", "what": "a print for my home office"} }
    ]},
    { title: "Corporate & Business", hotspots: [
      { box: [75, 972, 272, 1010], label: "Corporate Offices", act: {"t": "enquire", "title": "Corporate Offices", "sub": "Artwork for commercial, hospitality and interior projects.", "what": "artwork for corporate offices (trade enquiry)"} },
      { box: [75, 1014, 272, 1060], label: "Real Estate Projects", act: {"t": "enquire", "title": "Real Estate Projects", "sub": "Artwork for commercial, hospitality and interior projects.", "what": "artwork for real estate projects (trade enquiry)"} },
      { box: [75, 1064, 272, 1108], label: "Hotels", act: {"t": "enquire", "title": "Hotels", "sub": "Artwork for commercial, hospitality and interior projects.", "what": "artwork for hotels (trade enquiry)"} },
      { box: [75, 1113, 272, 1158], label: "Hospitals", act: {"t": "enquire", "title": "Hospitals", "sub": "Artwork for commercial, hospitality and interior projects.", "what": "artwork for hospitals (trade enquiry)"} },
      { box: [293, 972, 467, 1010], label: "Restaurants", act: {"t": "enquire", "title": "Restaurants", "sub": "Artwork for commercial, hospitality and interior projects.", "what": "artwork for restaurants (trade enquiry)"} },
      { box: [293, 1014, 467, 1060], label: "Interior Designers", act: {"t": "enquire", "title": "Interior Designers", "sub": "Artwork for commercial, hospitality and interior projects.", "what": "artwork for interior designers (trade enquiry)"} },
      { box: [293, 1064, 467, 1108], label: "Architects", act: {"t": "enquire", "title": "Architects", "sub": "Artwork for commercial, hospitality and interior projects.", "what": "artwork for architects (trade enquiry)"} },
      { box: [549, 1090, 742, 1114], label: "Request a trade consultation",
        act: { t: "whatsapp", text: "Hi M J Metal Studio, I'd like to request a trade consultation." } },
      { box: [549, 1134, 800, 1154], label: "Chat on WhatsApp",
        act: { t: "whatsapp", text: "Hi M J Metal Studio, I'd like to discuss a business project." } },
      { box: [549, 1155, 800, 1175], label: "Send an email",
        act: { t: "email", subject: "Trade consultation", text: "Hi M J Metal Studio, I'd like to discuss a business project." } }
    ]},
    { title: "Craftsmanship", hotspots: [
      { box: [68, 366, 868, 446], label: "Step 1: Image Assessment", act: {"t": "step", "k": 0} },
      { box: [68, 470, 868, 552], label: "Step 2: Colour Enhancement", act: {"t": "step", "k": 1} },
      { box: [68, 574, 868, 656], label: "Step 3: Precision Printing", act: {"t": "step", "k": 2} },
      { box: [68, 678, 868, 762], label: "Step 4: Heat Infusion", act: {"t": "step", "k": 3} },
      { box: [68, 776, 868, 860], label: "Step 5: Quality Inspection", act: {"t": "step", "k": 4} },
      { box: [68, 876, 868, 964], label: "Step 6: Packaging & Delivery", act: {"t": "step", "k": 5} }
    ]},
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
