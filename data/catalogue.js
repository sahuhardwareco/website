/* ==========================================================================
   SAHU HARDWARE & CO — Structured Product & Department Catalogue
   Edit this file to update departments, brands, products, or photo paths
   without touching page layout code.
   ========================================================================== */

window.SAHU_CONFIG = {
  phoneDisplay: "8340652336",
  phoneHref: "tel:+918340652336",
  whatsappNumber: "918340652336",
  email: "sahuhardwareco@gmail.com",
  gstin: "10AIMPK4019M1ZB",
  mapsUrl: "https://www.google.com/maps/search/?api=1&query=Sahu+Hardware+%26+Co.+Kadamkuan+Patna+Bihar+800003"
};

/**
 * 12 Hardware Departments
 * Priority 1 & 2 (Painting, Waterproofing, Putty, Plumbing, Sanitaryware)
 * appear first. Remaining departments are marked for enquiry / bulk orders.
 */
window.SAHU_DEPARTMENTS = [
  {
    id: "paints",
    group: "painting",
    priority: true,
    icon: "paint",
    badge_en: "Priority Department",
    badge_hi: "प्रमुख विभाग",
    name_en: "Paints & Painting Supplies",
    name_hi: "पेंट और पेंटिंग का सामान",
    desc_en: "Interior & exterior emulsions, enamels, primers, brushes, rollers, and thinners.",
    desc_hi: "इंटीरियर और एक्सटीरियर पेंट, इनेमल, प्राइमर, ब्रश, रोलर और थिनर।",
    brands: ["Berger Paints", "Dulux", "Kansai Nerolac"],
    keywords: "paint emulsion primer enamel brush roller berger dulux nerolac पेंट रंग ब्रश प्राइमर"
  },
  {
    id: "waterproofing",
    group: "painting",
    priority: true,
    icon: "drop",
    badge_en: "Priority Department",
    badge_hi: "प्रमुख विभाग",
    name_en: "Waterproofing & Chemicals",
    name_hi: "वॉटरप्रूफिंग और केमिकल्स",
    desc_en: "Roof, wall, and bathroom waterproofing compounds and construction chemicals.",
    desc_hi: "छत, दीवार और बाथरूम के लिए वॉटरप्रूफिंग केमिकल और कंपाउंड।",
    brands: ["Dr. Fixit / Pidilite"],
    keywords: "waterproofing dampness leakage dr fixit pidiproof chemical सीलन वॉटरप्रूफिंग"
  },
  {
    id: "putty",
    group: "painting",
    priority: true,
    icon: "trowel",
    badge_en: "Priority Department",
    badge_hi: "प्रमुख विभाग",
    name_en: "Wall Putty & Surface Prep",
    name_hi: "वॉल पुट्टी और प्राइमर",
    desc_en: "White cement wall putty, primers, sandpaper, and surface preparation materials.",
    desc_hi: "वॉल पुट्टी, प्राइमर, रेगमाल (सैंडपेपर) और दीवार तैयार करने का सामान।",
    brands: ["Birla White", "JK Wall Putty"],
    keywords: "putty wallcare birla jk primer sandpaper pop पुट्टी दीवार प्राइमर"
  },
  {
    id: "plumbing",
    group: "plumbing",
    priority: true,
    icon: "pipe",
    badge_en: "Priority Department",
    badge_hi: "प्रमुख विभाग",
    name_en: "Plumbing & Pipe Fittings",
    name_hi: "प्लंबिंग और पाइप फिटिंग",
    desc_en: "PVC, CPVC, UPVC pipes, elbows, tees, ball valves, brass & GI fittings, tank connectors.",
    desc_hi: "PVC, CPVC, UPVC पाइप, एल्बो, टी, वाल्व, ब्रास और GI फिटिंग, टंकी कनेक्टर।",
    brands: ["Enquire for Brands"],
    keywords: "plumbing pipe pvc cpvc upvc elbow tee valve tank connector प्लंबिंग पाइप नल टंकी"
  },
  {
    id: "sanitary",
    group: "plumbing",
    priority: true,
    icon: "tap",
    badge_en: "Priority Department",
    badge_hi: "प्रमुख विभाग",
    name_en: "Bathroom & Sanitaryware",
    name_hi: "बाथरूम फिटिंग और सैनिटरी",
    desc_en: "Bathroom taps, bib cocks, showers, wash basins, flush fittings, and floor drains.",
    desc_hi: "बाथरूम नल, बिब कॉक, शॉवर, वॉश बेसिन, फ्लश फिटिंग और जाली।",
    brands: ["Enquire for Brands"],
    keywords: "bathroom tap faucet shower basin toilet sink drain नल बाथरूम बेसिन शॉवर"
  },
  {
    id: "fasteners",
    group: "hardware",
    priority: false,
    icon: "screw",
    badge_en: "Enquire / Bulk Available",
    badge_hi: "उपलब्धता / थोक ऑर्डर पूछें",
    name_en: "Nails, Screws & Fasteners",
    name_hi: "कील, स्क्रू, नट-बोल्ट",
    desc_en: "Wood, drywall & self-tapping screws, iron/concrete nails, nuts, bolts, washers, anchors.",
    desc_hi: "लकड़ी व मेटल स्क्रू, कील, नट-बोल्ट, वॉशर और वॉल प्लग।",
    brands: ["Enquire for Availability"],
    keywords: "screw nail nut bolt washer anchor fastener कील स्क्रू पेंच नट बोल्ट"
  },
  {
    id: "adhesives",
    group: "hardware",
    priority: false,
    icon: "sealant",
    badge_en: "Enquire / Bulk Available",
    badge_hi: "उपलब्धता / थोक ऑर्डर पूछें",
    name_en: "Adhesives, Sealants & Tapes",
    name_hi: "गोंद, सीलेंट और टेप",
    desc_en: "Wood adhesives, epoxy, silicone sealants, PVC/CPVC solvent cement, PTFE & masking tapes.",
    desc_hi: "लकड़ी का गोंद, एपॉक्सी, सिलिकॉन सीलेंट, सॉल्वेंट सीमेंट और टेप।",
    brands: ["Enquire for Availability"],
    keywords: "adhesive glue fevicol araldite m-seal silicone tape solvent cement गोंद टेप"
  },
  {
    id: "tools",
    group: "hardware",
    priority: false,
    icon: "wrench",
    badge_en: "Enquire / Bulk Available",
    badge_hi: "उपलब्धता / थोक ऑर्डर पूछें",
    name_en: "Hand & Power Tools",
    name_hi: "हैंड और पावर टूल्स",
    desc_en: "Hammers, pliers, spanners, screwdrivers, measuring tapes, drill bits, and cutting discs.",
    desc_hi: "हथौड़ा, प्लास, पाना, पेचकस, इंची टेप, ड्रिल बिट और कटिंग ब्लेड।",
    brands: ["Enquire for Availability"],
    keywords: "tool hammer plier spanner wrench drill cutter blade tape औजार हथौड़ा प्लास"
  },
  {
    id: "locks",
    group: "hardware",
    priority: false,
    icon: "lock",
    badge_en: "Enquire / Bulk Available",
    badge_hi: "उपलब्धता / थोक ऑर्डर पूछें",
    name_en: "Locks, Hinges & Door Fittings",
    name_hi: "ताले, कब्जे और दरवाजे का सामान",
    desc_en: "Padlocks, mortise locks, door handles, hinges, tower bolts, aldrops, and stoppers.",
    desc_hi: "ताले, डोर हैंडल, कब्जे, सिटकनी, अलड्रॉप और डोर स्टॉपर।",
    brands: ["Enquire for Availability"],
    keywords: "lock padlock handle hinge tower bolt aldrop door ताला हैंडल कब्जा दरवाजा"
  },
  {
    id: "electrical",
    group: "electrical",
    priority: false,
    icon: "bolt",
    badge_en: "Enquire / Bulk Available",
    badge_hi: "उपलब्धता / थोक ऑर्डर पूछें",
    name_en: "Electrical Supplies",
    name_hi: "बिजली और वायरिंग का सामान",
    desc_en: "House-wiring cables, PVC conduits, switches, sockets, MCBs, and insulation tape.",
    desc_hi: "बिजली के तार, पाइप, स्विच, सॉकेट, एमसीबी और इन्सुलेशन टेप।",
    brands: ["Enquire for Availability"],
    keywords: "electrical wire cable switch socket mcb conduit bulb बिजली तार स्विच"
  },
  {
    id: "cement",
    group: "building",
    priority: false,
    icon: "bricks",
    badge_en: "Enquire / Bulk Available",
    badge_hi: "उपलब्धता / थोक ऑर्डर पूछें",
    name_en: "Cement & Masonry Materials",
    name_hi: "सीमेंट और निर्माण सामग्री",
    desc_en: "Cement, white cement, POP, tile adhesives, binding wire, and wire mesh.",
    desc_hi: "सीमेंट, व्हाइट सीमेंट, पीओपी, टाइल एडहेसिव, बाइंडिंग तार और जाली।",
    brands: ["Enquire for Availability"],
    keywords: "cement masonry pop tile adhesive binding wire mesh सीमेंट निर्माण मसाला"
  },
  {
    id: "safety",
    group: "building",
    priority: false,
    icon: "shield",
    badge_en: "Enquire / Bulk Available",
    badge_hi: "उपलब्धता / थोक ऑर्डर पूछें",
    name_en: "Furniture Hardware & Safety",
    name_hi: "फर्नीचर हार्डवेयर और सेफ्टी",
    desc_en: "Drawer channels, cabinet fittings, ropes, tarpaulins, safety gloves, and helmets.",
    desc_hi: "दराज चैनल, कैबिनेट फिटिंग, रस्सी, तिरपाल, सेफ्टी ग्लव्स और हेलमेट।",
    brands: ["Enquire for Availability"],
    keywords: "safety helmet gloves rope tarpaulin furniture channel hinge सेफ्टी रस्सी तिरपाल"
  }
];

/**
 * Curated Featured Items & Identified Brands
 * Note: No invented prices or fake "In Stock" claims. Every card routes to
 * a pre-filled WhatsApp enquiry so the store confirms availability and rate.
 */
window.SAHU_PRODUCTS = [
  {
    id: "berger-silk-glamour",
    dept: "paints",
    group: "painting",
    brand: "Berger Paints",
    name_en: "Berger Silk & Glamour",
    name_hi: "बर्जर सिल्क और ग्लैमर",
    use_en: "Smooth interior wall emulsion finishes for homes and offices.",
    use_hi: "घर और ऑफिस की अंदरूनी दीवारों के लिए स्मूथ इंटीरियर पेंट।",
    spec_en: "Pack sizes & shades: Confirm with store",
    spec_hi: "पैक साइज और शेड: दुकान से कन्फर्म करें",
    image: "",
    keywords: "berger silk glamour interior wall paint emulsion बर्जर सिल्क पेंट"
  },
  {
    id: "berger-weathercoat",
    dept: "paints",
    group: "painting",
    brand: "Berger Paints",
    name_en: "Berger WeatherCoat & XP Advanced",
    name_hi: "बर्जर वेदरकोट और XP एडवांस्ड",
    use_en: "Exterior wall paint designed to protect outer walls against weather.",
    use_hi: "बाहरी दीवारों को धूप और बारिश से बचाने वाला एक्सटीरियर पेंट।",
    spec_en: "Pack sizes & finish: Confirm with store",
    spec_hi: "पैक साइज और फिनिश: दुकान से कन्फर्म करें",
    image: "",
    keywords: "berger weathercoat xp advanced exterior paint बर्जर वेदरकोट बाहरी पेंट"
  },
  {
    id: "dulux-velvet-touch",
    dept: "paints",
    group: "painting",
    brand: "Dulux",
    name_en: "Dulux Velvet Touch & Emulsions",
    name_hi: "ड्यूलक्स वेल्वेट टच और इमल्शन",
    use_en: "Interior and exterior wall paints across smooth and durable finishes.",
    use_hi: "अंदरूनी और बाहरी दीवारों के लिए ड्यूलक्स पेंट।",
    spec_en: "Shades & pack sizes: Confirm with store",
    spec_hi: "शेड और पैक साइज: दुकान से कन्फर्म करें",
    image: "",
    keywords: "dulux velvet touch interior exterior emulsion paint ड्यूलक्स पेंट"
  },
  {
    id: "nerolac-paints",
    dept: "paints",
    group: "painting",
    brand: "Kansai Nerolac",
    name_en: "Kansai Nerolac Interior & Exterior Paints",
    name_hi: "कंसाई नेरोलैक पेंट्स",
    use_en: "Wall paints, primers, and decorative coatings for residential and commercial work.",
    use_hi: "घर और कमर्शियल काम के लिए इंटीरियर और एक्सटीरियर पेंट।",
    spec_en: "Variants & pack sizes: Confirm with store",
    spec_hi: "वेरिएंट और पैक साइज: दुकान से कन्फर्म करें",
    image: "",
    keywords: "kansai nerolac paint interior exterior primer नेरोलैक पेंट"
  },
  {
    id: "dr-fixit-pidiproof",
    dept: "waterproofing",
    group: "painting",
    brand: "Dr. Fixit / Pidilite",
    name_en: "Dr. Fixit Pidiproof LW+",
    name_hi: "डॉ. फिक्सिट पिडीप्रूफ LW+",
    use_en: "Integral liquid waterproofing compound for concrete, plaster, and roof slabs.",
    use_hi: "छत, प्लास्टर और कंक्रीट को सीलन से बचाने वाला वॉटरप्रूफिंग लिक्विड।",
    spec_en: "Ask for available bottle & drum sizes",
    spec_hi: "उपलब्ध पैक साइज के लिए पूछें",
    image: "",
    keywords: "dr fixit pidilite pidiproof lw+ waterproofing compound डॉ फिक्सिट वॉटरप्रूफिंग"
  },
  {
    id: "birla-white-putty",
    dept: "putty",
    group: "painting",
    brand: "Birla White",
    name_en: "Birla White WallCare Putty",
    name_hi: "बिरला व्हाइट वॉलकेयर पुट्टी",
    use_en: "White cement-based wall putty for smooth, paint-ready interior and exterior walls.",
    use_hi: "पेंट से पहले दीवारों को चिकना और मजबूत बनाने के लिए वॉल पुट्टी।",
    spec_en: "Bag sizes: Confirm with store",
    spec_hi: "बैग साइज: दुकान से कन्फर्म करें",
    image: "",
    keywords: "birla white wallcare wall putty cement बिरला पुट्टी"
  },
  {
    id: "jk-wall-putty",
    dept: "putty",
    group: "painting",
    brand: "JK Wall Putty",
    name_en: "JK Wall Putty & Surface Primers",
    name_hi: "जेके वॉल पुट्टी और प्राइमर",
    use_en: "Wall putty and surface-prep primers before applying interior or exterior paint.",
    use_hi: "पेंटिंग से पहले सतह तैयार करने के लिए जेके वॉल पुट्टी और प्राइमर।",
    spec_en: "Bag & pack sizes: Confirm with store",
    spec_hi: "पैक साइज: दुकान से कन्फर्म करें",
    image: "",
    keywords: "jk wall putty primer surface preparation जेके पुट्टी प्राइमर"
  },
  {
    id: "cpvc-pvc-pipes",
    dept: "plumbing",
    group: "plumbing",
    brand: "Plumbing Range",
    name_en: "PVC, CPVC & UPVC Pipes and Fittings",
    name_hi: "PVC, CPVC और UPVC पाइप व फिटिंग",
    use_en: "Hot and cold water supply pipes, elbows, tees, couplers, and tank connections.",
    use_hi: "ठंडे व गर्म पानी के पाइप, एल्बो, टी, सॉकेट और टंकी फिटिंग।",
    spec_en: "Sizes & brands: Ask on WhatsApp",
    spec_hi: "साइज और ब्रांड: WhatsApp पर पूछें",
    image: "",
    keywords: "pvc cpvc upvc pipe elbow tee socket plumbing प्लंबिंग पाइप फिटिंग"
  },
  {
    id: "taps-valves-sanitary",
    dept: "sanitary",
    group: "plumbing",
    brand: "Plumbing & Sanitary",
    name_en: "Taps, Bib Cocks, Ball Valves & Mixers",
    name_hi: "नल, बिब कॉक, बॉल वाल्व और मिक्सर",
    use_en: "Everyday bathroom, kitchen, and water-line taps, valves, and flush accessories.",
    use_hi: "बाथरूम, किचन और पानी की लाइन के लिए नल, वाल्व और फिटिंग।",
    spec_en: "Models & availability: Confirm with store",
    spec_hi: "मॉडल और उपलब्धता: दुकान से पूछें",
    image: "",
    keywords: "tap bib cock ball valve mixer bathroom kitchen नल वाल्व बाथरूम"
  },
  {
    id: "fasteners-bulk",
    dept: "fasteners",
    group: "hardware",
    brand: "General Hardware",
    name_en: "Screws, Nails, Nuts, Bolts & Anchors",
    name_hi: "स्क्रू, कील, नट-बोल्ट और वॉल प्लग",
    use_en: "Small packets for home repairs as well as bulk site quantities on order.",
    use_hi: "घर की मरम्मत के छोटे पैकेट और साइट के लिए थोक ऑर्डर उपलब्ध।",
    spec_en: "Sizes & bulk rates: Enquire on WhatsApp",
    spec_hi: "साइज और थोक रेट: WhatsApp पर पूछें",
    image: "",
    keywords: "screw nail nut bolt washer anchor 2 inch स्क्रू कील नट बोल्ट"
  },
  {
    id: "adhesives-sealants-item",
    dept: "adhesives",
    group: "hardware",
    brand: "Adhesives & Tapes",
    name_en: "Wood Adhesives, Silicone Sealants & Tapes",
    name_hi: "गोंद, सिलिकॉन सीलेंट और सॉल्वेंट सीमेंट",
    use_en: "Carpentry glue, PVC/CPVC solvent cement, PTFE thread tape, and masking tapes.",
    use_hi: "लकड़ी का गोंद, PVC/CPVC सॉल्वेंट, टेफ्लॉन टेप और मास्किंग टेप।",
    spec_en: "Enquire for availability & bulk rates",
    spec_hi: "उपलब्धता और थोक रेट के लिए पूछें",
    image: "",
    keywords: "adhesive glue fevicol silicone sealant tape solvent cement गोंद टेप"
  },
  {
    id: "hand-power-tools-item",
    dept: "tools",
    group: "hardware",
    brand: "Tools & Accessories",
    name_en: "Hand Tools, Drill Bits & Cutting Blades",
    name_hi: "हैंड टूल्स, ड्रिल बिट और कटिंग ब्लेड",
    use_en: "Hammers, pliers, spanners, screwdrivers, measuring tapes, and cutting discs.",
    use_hi: "हथौड़ा, प्लास, पाना, पेचकस, इंची टेप और कटिंग डिस्क।",
    spec_en: "Available on enquiry / bulk order",
    spec_hi: "पूछताछ और थोक ऑर्डर पर उपलब्ध",
    image: "",
    keywords: "tool hammer plier spanner wrench drill bit cutter blade औजार हथौड़ा"
  },
  {
    id: "locks-door-hardware-item",
    dept: "locks",
    group: "hardware",
    brand: "Door Hardware",
    name_en: "Locks, Hinges, Tower Bolts & Handles",
    name_hi: "ताले, कब्जे, सिटकनी और डोर हैंडल",
    use_en: "Padlocks, door handles, butt hinges, aldrops, and door stoppers for homes and sites.",
    use_hi: "ताले, डोर हैंडल, कब्जे, अलड्रॉप और डोर स्टॉपर।",
    spec_en: "Available on enquiry / bulk order",
    spec_hi: "पूछताछ और थोक ऑर्डर पर उपलब्ध",
    image: "",
    keywords: "lock padlock hinge tower bolt aldrop handle door ताला कब्जा हैंडल"
  },
  {
    id: "electrical-supplies-item",
    dept: "electrical",
    group: "electrical",
    brand: "Electrical Range",
    name_en: "Wires, Conduits, Switches & MCBs",
    name_hi: "बिजली के तार, पाइप, स्विच और एमसीबी",
    use_en: "House-wiring cables, PVC conduits, modular switches, sockets, and circuit breakers.",
    use_hi: "हाउस वायरिंग केबल, PVC पाइप, स्विच, सॉकेट और एमसीबी।",
    spec_en: "Available on enquiry / bulk order",
    spec_hi: "पूछताछ और थोक ऑर्डर पर उपलब्ध",
    image: "",
    keywords: "electrical wire cable switch socket mcb conduit बिजली तार स्विच"
  },
  {
    id: "cement-safety-item",
    dept: "cement",
    group: "building",
    brand: "Construction & Safety",
    name_en: "Cement, POP, Tile Adhesive & Safety Gear",
    name_hi: "सीमेंट, पीओपी, टाइल एडहेसिव और सेफ्टी सामान",
    use_en: "Construction cement, binding wire, wire mesh, ropes, tarpaulins, and protective gloves.",
    use_hi: "सीमेंट, बाइंडिंग तार, जाली, रस्सी, तिरपाल और सेफ्टी ग्लव्स।",
    spec_en: "Available on enquiry / bulk order",
    spec_hi: "पूछताछ और थोक ऑर्डर पर उपलब्ध",
    image: "",
    keywords: "cement pop tile adhesive wire mesh safety rope tarpaulin सीमेंट रस्सी सेफ्टी"
  }
];
