import { Product, Review, FAQItem, DayHours } from "./types";

export const BUSINESS_INFO = {
  name: "Shree Balaji Electricals & Hardware",
  tagline: "Your Trusted Neighborhood Hardware Store",
  category: "Hardware Store & Electrical Supplies",
  description: "Shree Balaji Electricals & Hardware has been serving homeowners, electricians, and contractors with quality hardware, plumbing materials, electrical products, paints, and power tools. We offer competitive prices, expert advice, and fast home delivery within the local area.",
  phone: "+91 98765 43210",
  whatsapp: "+91 98765 43210",
  email: "info@balajihardware.in",
  website: "www.balajihardware.in",
  address: "Shop No. 18, Main Market, Raj Nagar Extension, Ghaziabad, Uttar Pradesh – 201017",
  stats: {
    yearsInBusiness: 15,
    happyCustomers: "8,500+",
    productsAvailable: "3,000+",
    dailyVisitors: "120+"
  },
  socials: {
    facebook: "https://facebook.com/balajihardware",
    instagram: "https://instagram.com/balajihardware",
    youtube: "https://youtube.com/@balajihardware"
  }
};

export const SERVICES = [
  { id: "elec", name: "Electrical supplies", desc: "Premium switches, wires, LEDs, MCBs, fans, and safety gear." },
  { id: "plumb", name: "Plumbing materials", desc: "CPVC pipes, brass fittings, adhesives, tapes, and bathroom fixtures." },
  { id: "paint", name: "Paints & accessories", desc: "High-quality wall paints, primers, brushes, and masking tapes." },
  { id: "powertool", name: "Power tools", desc: "Heavy-duty drill machines, angle grinders, and rotary hammers." },
  { id: "handtool", name: "Hand tools", desc: "Screwdrivers, spanners, hammers, pliers, and measuring tapes." },
  { id: "pvc", name: "PVC pipes & fittings", desc: "Durable agricultural & domestic CPVC/UPVC pipes and elbows." },
  { id: "delivery", name: "Home delivery", desc: "Quick and hassle-free same-day delivery within a 10 km radius." },
  { id: "bulk", name: "Bulk contractor orders", desc: "Special wholesale pricing and direct supply for contractors." }
];

export const PRODUCTS: Product[] = [
  // Electrical Supplies
  {
    id: "elec-1",
    name: "LED Bulb (9W)",
    price: 120,
    category: "Electrical supplies",
    unit: "pc",
    brand: "Syska / Philips",
    description: "Energy efficient 9W cool day light LED bulb with B22 base.",
    inStock: true,
    isPopular: true
  },
  {
    id: "elec-2",
    name: "Modular Switch (6A)",
    price: 85,
    category: "Electrical supplies",
    unit: "pc",
    brand: "Anchor / Havells",
    description: "Elegant white modular single-pole switch, smooth operation.",
    inStock: true,
    isPopular: true
  },
  {
    id: "elec-3",
    name: "Ceiling Fan (1200mm)",
    price: 1950,
    category: "Electrical supplies",
    unit: "pc",
    brand: "Crompton / Orient",
    description: "High-speed 3-blade energy efficient fan with elegant finish.",
    inStock: true,
    isPopular: true
  },
  {
    id: "elec-4",
    name: "Copper Wire 1.5 Sq mm (90m)",
    price: 1450,
    category: "Electrical supplies",
    unit: "roll",
    brand: "Finolex / Polycab",
    description: "Flame retardant multi-strand copper wire for domestic electrical wiring.",
    inStock: true
  },
  {
    id: "elec-5",
    name: "Modular 6-Socket Board",
    price: 350,
    category: "Electrical supplies",
    unit: "pc",
    brand: "Concor",
    description: "Heavy duty spike guard / extension board with fuse indicator.",
    inStock: true
  },
  {
    id: "elec-6",
    name: "MCB Double Pole (32A)",
    price: 420,
    category: "Electrical supplies",
    unit: "pc",
    brand: "Havells / L&T",
    description: "Overload and short-circuit protection switch for safety.",
    inStock: true
  },

  // PVC Pipes & Fittings
  {
    id: "pvc-1",
    name: "PVC Pipe (1 inch, 10ft)",
    price: 260,
    category: "PVC pipes & fittings",
    unit: "length",
    brand: "Supreme / Astral",
    description: "Heavy duty 1 inch CPVC plumbing pipe for hot and cold water.",
    inStock: true,
    isPopular: true
  },
  {
    id: "pvc-2",
    name: "CPVC Elbow (1 inch)",
    price: 18,
    category: "PVC pipes & fittings",
    unit: "pc",
    brand: "Supreme",
    description: "90-degree CPVC socket elbow for high pressure flow.",
    inStock: true
  },
  {
    id: "pvc-3",
    name: "CPVC Tee (1 inch)",
    price: 25,
    category: "PVC pipes & fittings",
    unit: "pc",
    brand: "Astral",
    description: "CPVC T-joint connector for plumbing branch lines.",
    inStock: true
  },
  {
    id: "pvc-4",
    name: "CPVC Solvent Cement (118ml)",
    price: 140,
    category: "PVC pipes & fittings",
    unit: "can",
    brand: "Astral / Weld-On",
    description: "Fast-setting clear solvent cement for joining CPVC pipes.",
    inStock: true
  },

  // Power Tools
  {
    id: "tool-1",
    name: "Drill Machine (13mm, 650W)",
    price: 2850,
    category: "Power tools",
    unit: "pc",
    brand: "Bosch / Black & Decker",
    description: "Variable speed reversible impact drill with auxiliary handle.",
    inStock: true,
    isPopular: true
  },
  {
    id: "tool-2",
    name: "Angle Grinder (4 inch, 850W)",
    price: 3200,
    category: "Power tools",
    unit: "pc",
    brand: "Bosch",
    description: "Heavy-duty electric grinder for metal cutting, grinding, and polishing.",
    inStock: true
  },
  {
    id: "tool-3",
    name: "Rotary Hammer Drill (20mm)",
    price: 4500,
    category: "Power tools",
    unit: "pc",
    brand: "Dewalt",
    description: "Professional grade rotary hammer drill for solid concrete drilling.",
    inStock: true
  },

  // Paints & Accessories
  {
    id: "paint-1",
    name: "Wall Paint (Apex Exterior, 10L)",
    price: 2450,
    category: "Paints & accessories",
    unit: "bucket",
    brand: "Asian Paints / Berger",
    description: "Premium exterior emulsion paint, weatherproof and high durability.",
    inStock: true,
    isPopular: true
  },
  {
    id: "paint-2",
    name: "Paint Brush (3 inch)",
    price: 75,
    category: "Paints & accessories",
    unit: "pc",
    brand: "Gattu",
    description: "Soft synthetic bristled brush for smooth emulsion application.",
    inStock: true
  },
  {
    id: "paint-3",
    name: "Metal Primer (1L)",
    price: 190,
    category: "Paints & accessories",
    unit: "can",
    brand: "Asian Paints",
    description: "Anti-rust red oxide metal primer to protect iron work.",
    inStock: true
  },
  {
    id: "paint-4",
    name: "Masking Tape (2 inch)",
    price: 60,
    category: "Paints & accessories",
    unit: "roll",
    brand: "Abro",
    description: "Easy-peel paper adhesive masking tape for clean painting borders.",
    inStock: true
  },

  // Hand Tools
  {
    id: "hand-1",
    name: "Screwdriver Set (8-in-1)",
    price: 240,
    category: "Hand tools",
    unit: "set",
    brand: "Taparia",
    description: "Multi-purpose tester-embedded driver kit with comfortable grip handle.",
    inStock: true
  },
  {
    id: "hand-2",
    name: "Adjustable Spanner (10 inch)",
    price: 310,
    category: "Hand tools",
    unit: "pc",
    brand: "Taparia",
    description: "Chrome plated heavy-duty adjustable wrench with measurement scale.",
    inStock: true
  },
  {
    id: "hand-3",
    name: "Heavy Duty Claw Hammer",
    price: 180,
    category: "Hand tools",
    unit: "pc",
    brand: "Stanley / Taparia",
    description: "High carbon steel polished head claw hammer with fiberglass handle.",
    inStock: true
  },

  // Plumbing Materials
  {
    id: "plumb-1",
    name: "Brass Water Tap (1/2 inch)",
    price: 320,
    category: "Plumbing materials",
    unit: "pc",
    brand: "Jaquar / Parryware",
    description: "Durable chrome finished heavy solid brass bib tap for sink/bathroom.",
    inStock: true
  },
  {
    id: "plumb-2",
    name: "Teflon Thread Tape",
    price: 25,
    category: "Plumbing materials",
    unit: "roll",
    brand: "Champion",
    description: "Professional grade white seal tape to prevent leakage in threaded fittings.",
    inStock: true
  },
  {
    id: "plumb-3",
    name: "Flexible Waste Pipe (Sink)",
    price: 45,
    category: "Plumbing materials",
    unit: "pc",
    brand: "Supreme",
    description: "Expandable flexible PVC corrugated drain connection pipe.",
    inStock: true
  },
  {
    id: "plumb-4",
    name: "Stainless Steel Sink (24x18)",
    price: 1850,
    category: "Plumbing materials",
    unit: "pc",
    brand: "Neelkanth",
    description: "High-grade satin finish rust-resistant single bowl kitchen sink.",
    inStock: true
  }
];

export const REVIEWS: Review[] = [
  {
    id: "rev-1",
    author: "Rajesh Kumar",
    rating: 5,
    comment: "Excellent service and reasonable prices. Staff is very helpful and guided me to buy the exact wire guage needed.",
    date: "2026-06-15",
    verified: true
  },
  {
    id: "rev-2",
    author: "Priya Sharma",
    rating: 5,
    comment: "One-stop shop for all home repair materials. Hand tools and CPVC fittings are always in stock. Extremely convenient location.",
    date: "2026-07-02",
    verified: true
  },
  {
    id: "rev-3",
    author: "Amit Verma",
    rating: 4,
    comment: "Fast delivery and genuine electrical products. Called them for a bulk order of modular switches and they delivered within 2 hours.",
    date: "2026-07-09",
    verified: true
  }
];

export const BUSINESS_HOURS: DayHours[] = [
  { day: "Monday", open: "08:30", close: "20:30", label: "8:30 AM – 8:30 PM", isClosed: false },
  { day: "Tuesday", open: "08:30", close: "20:30", label: "8:30 AM – 8:30 PM", isClosed: false },
  { day: "Wednesday", open: "08:30", close: "20:30", label: "8:30 AM – 8:30 PM", isClosed: false },
  { day: "Thursday", open: "08:30", close: "20:30", label: "8:30 AM – 8:30 PM", isClosed: false },
  { day: "Friday", open: "08:30", close: "20:30", label: "8:30 AM – 8:30 PM", isClosed: false },
  { day: "Saturday", open: "08:30", close: "21:00", label: "8:30 AM – 9:00 PM", isClosed: false },
  { day: "Sunday", open: "09:00", close: "14:00", label: "9:00 AM – 2:00 PM", isClosed: false }
];

export const FAQS: FAQItem[] = [
  {
    id: "faq-1",
    question: "Do you provide home delivery?",
    answer: "Yes, we provide same-day home delivery for all local orders within a 10 km radius of our shop in Raj Nagar Extension, Ghaziabad."
  },
  {
    id: "faq-2",
    question: "Do you accept UPI?",
    answer: "Yes, absolutely! We accept all major UPI payments (GPay, PhonePe, Paytm, BharatPe), debit/credit cards, cash, and net banking."
  },
  {
    id: "faq-3",
    question: "Can contractors place bulk orders?",
    answer: "Yes, contractors and builders can place bulk orders. We offer special wholesale pricing, tax-compliant GST billing, and dedicated transport assistance for large volume orders."
  },
  {
    id: "faq-4",
    question: "Are the products genuine with warranty?",
    answer: "We deal strictly in 100% genuine products directly sourced from leading brands such as Finolex, Havells, Supreme, Astral, Taparia, Bosch, Asian Paints, and Syska. Branded tools and electricals carry their official manufacturer warranties."
  },
  {
    id: "faq-5",
    question: "Do you offer GST billing?",
    answer: "Yes, we provide full GST invoices for all purchases. Please provide your business GSTIN at the time of order booking or checkout to claim input tax credit."
  }
];
