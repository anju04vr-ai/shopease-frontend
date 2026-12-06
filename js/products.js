/**
 * ShopEase - Shared Product Catalog
 * Currency: Indian Rupee (INR ₹)
 * Exchange Rate Benchmark: 1 USD = ₹92.48 (FBIL / RBI Benchmark Reference Rate)
 * Numbering Format: Indian Numbering System (e.g. ₹1,000, ₹10,000, ₹1,00,000)
 *
 * Contains 24+ sample products across 6 categories:
 * - Clothing
 * - Electronics
 * - Footwear
 * - Accessories
 * - Beauty
 * - Home Appliances
 */

const CURRENCY_CONFIG = {
  currency: 'INR',
  symbol: '₹',
  code: 'INR',
  locale: 'en-IN',
  exchangeRate: 92.48,
  exchangeRateSource: 'FBIL / RBI Official Benchmark Reference Rate (1 USD = ₹92.48)'
};

const PRODUCTS = [
  // --- CLOTHING (4 products) ---
  {
    id: 1,
    name: "Classic Oxford Cotton Shirt",
    category: "Clothing",
    description: "Tailored from 100% breathable organic cotton, this versatile Oxford shirt features a sharp button-down collar and durable pearl-finish buttons. Perfect for both casual office days and weekend brunches.",
    features: [
      "100% Premium Organic Cotton",
      "Regular comfortable fit with pre-shrunk fabric",
      "Reinforced collar and button placket",
      "Machine washable with color-lock technology"
    ],
    image: "https://images.unsplash.com/photo-1596755094514-f87e34085b2c?auto=format&fit=crop&w=800&q=80",
    originalPrice: 4623,
    sellingPrice: 3236,
    rating: 4.6,
    reviewCount: 142,
    stock: 28,
    isPopular: true,
    isFeatured: true,
    isNew: false,
    badge: "Bestseller"
  },
  {
    id: 2,
    name: "Vintage Distressed Denim Jacket",
    category: "Clothing",
    description: "An iconic trucker jacket crafted with heavy-duty denim. Finished in an authentic vintage wash with subtle distress detailing, dual chest flap pockets, and adjustable waist tabs.",
    features: [
      "Heavyweight 12.5 oz durable cotton denim",
      "Custom branded copper hardware",
      "Twin welt hand pockets and twin chest flap pockets",
      "Timeless silhouette that ages gracefully"
    ],
    image: "https://images.unsplash.com/photo-1576995853123-5a10305d93c0?auto=format&fit=crop&w=800&q=80",
    originalPrice: 8322,
    sellingPrice: 6473,
    rating: 4.8,
    reviewCount: 98,
    stock: 15,
    isPopular: true,
    isFeatured: false,
    isNew: true,
    badge: "Trending"
  },
  {
    id: 3,
    name: "Floral Wrap Summer Midi Dress",
    category: "Clothing",
    description: "Flowy, lightweight midi wrap dress printed with delicate botanical florals. Designed with a flattering V-neckline, self-tie waist belt, and flutter sleeves.",
    features: [
      "Ultra-soft breathable viscose blend",
      "Adjustable wrap tie for custom silhouette",
      "Ruffled high-low hemline with lining",
      "Wrinkle-resistant and travel friendly"
    ],
    image: "https://images.unsplash.com/photo-1572804013309-59a88b7e92f1?auto=format&fit=crop&w=800&q=80",
    originalPrice: 5548,
    sellingPrice: 3930,
    rating: 4.5,
    reviewCount: 86,
    stock: 19,
    isPopular: false,
    isFeatured: true,
    isNew: true,
    badge: "New Arrival"
  },
  {
    id: 4,
    name: "Slim-Fit Stretch Chino Trousers",
    category: "Clothing",
    description: "Contemporary chinos engineered with flexible 4-way stretch fabric. Crisp flat-front styling pairs seamlessly with tees, polos, or formal blazers.",
    features: [
      "97% Cotton, 3% Elastane stretch twill",
      "Modern slim tapered leg profile",
      "Deep slant side pockets and button-through back pockets",
      "Shape-retention waistband"
    ],
    image: "https://images.unsplash.com/photo-1473966968600-fa801b869a1a?auto=format&fit=crop&w=800&q=80",
    originalPrice: 5085,
    sellingPrice: 3698,
    rating: 4.4,
    reviewCount: 64,
    stock: 22,
    isPopular: false,
    isFeatured: false,
    isNew: false,
    badge: "Special Offer"
  },

  // --- ELECTRONICS (4 products) ---
  {
    id: 5,
    name: "AeroTune Noise-Cancelling Headphones",
    category: "Electronics",
    description: "Engineered with Hybrid Active Noise Cancellation (ANC) and custom 40mm titanium drivers, AeroTune delivers studio-grade acoustics and up to 45 hours of playtime.",
    features: [
      "Hybrid ANC blocking up to 38dB of ambient noise",
      "40mm High-Res titanium audio drivers",
      "Up to 45-hour battery life with fast USB-C charge",
      "Dual mic ENC for crystal-clear voice calling"
    ],
    image: "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?auto=format&fit=crop&w=800&q=80",
    originalPrice: 18495,
    sellingPrice: 12946,
    rating: 4.9,
    reviewCount: 412,
    stock: 12,
    isPopular: true,
    isFeatured: true,
    isNew: false,
    badge: "Hot Deal"
  },
  {
    id: 6,
    name: "PulseFit Smartwatch Pro Series 5",
    category: "Electronics",
    description: "Track your health with precision using PulseFit Pro. Equipped with a 1.43-inch Always-On AMOLED screen, SpO2 sensor, continuous heart rate monitor, and 100+ sports modes.",
    features: [
      "Ultra-bright 1000 nits Always-On AMOLED display",
      "All-day health tracking: Heart rate, Sleep, Blood Oxygen",
      "IP68 5ATM water resistance up to 50 meters",
      "Up to 10 days battery on a single magnetic charge"
    ],
    image: "https://images.unsplash.com/photo-1523275335684-37898b6baf30?auto=format&fit=crop&w=800&q=80",
    originalPrice: 13871,
    sellingPrice: 9247,
    rating: 4.7,
    reviewCount: 328,
    stock: 24,
    isPopular: true,
    isFeatured: true,
    isNew: true,
    badge: "Bestseller"
  },
  {
    id: 7,
    name: "BoomBox 360 Portable Bluetooth Speaker",
    category: "Electronics",
    description: "Fill any room or outdoor gathering with room-filling 360-degree stereo sound and punchy dual passive bass radiators. Rugged waterproof design built for the outdoors.",
    features: [
      "24W omnidirectional room-filling audio output",
      "IPX7 waterproof and dustproof exterior",
      "18-hour continuous battery life",
      "TWS pairing to link two speakers for stereo sound"
    ],
    image: "https://images.unsplash.com/photo-1545454675-3531b543be5d?auto=format&fit=crop&w=800&q=80",
    originalPrice: 7397,
    sellingPrice: 4623,
    rating: 4.6,
    reviewCount: 195,
    stock: 35,
    isPopular: false,
    isFeatured: false,
    isNew: false,
    badge: "37% Off"
  },
  {
    id: 8,
    name: "UltraView 4K Action Camera Ultra",
    category: "Electronics",
    description: "Capture thrilling adventures in ultra-sharp 4K at 60FPS. Features 6-axis electronic image stabilization, a waterproof casing rated to 40 meters, and Wi-Fi phone connectivity.",
    features: [
      "Native 4K/60FPS video & 20MP high-res stills",
      "HyperSmooth 6-axis gyroscope stabilization",
      "Waterproof down to 40m with included case",
      "Dual touchscreens: Front selfie screen and rear display"
    ],
    image: "https://images.unsplash.com/photo-1526170375885-4d8ecf77b99f?auto=format&fit=crop&w=800&q=80",
    originalPrice: 16645,
    sellingPrice: 11559,
    rating: 4.5,
    reviewCount: 110,
    stock: 8,
    isPopular: false,
    isFeatured: false,
    isNew: true,
    badge: "Trending"
  },

  // --- FOOTWEAR (4 products) ---
  {
    id: 9,
    name: "AirStrider Cloud Running Sneakers",
    category: "Footwear",
    description: "Engineered for maximum energy return and supreme cushioning. Breathable engineered mesh upper keeps feet cool, while the responsive foam sole absorbs shock on every stride.",
    features: [
      "Responsive CloudFoam midsole cushioning",
      "Breathable seamless knit upper",
      "High-traction anti-slip rubber outsole",
      "Ergonomic arch support insole"
    ],
    image: "https://images.unsplash.com/photo-1542291026-7eec264c27ff?auto=format&fit=crop&w=800&q=80",
    originalPrice: 11097,
    sellingPrice: 7860,
    rating: 4.8,
    reviewCount: 284,
    stock: 18,
    isPopular: true,
    isFeatured: true,
    isNew: false,
    badge: "Bestseller"
  },
  {
    id: 10,
    name: "Heritage Handcrafted Leather Oxfords",
    category: "Footwear",
    description: "Classic cap-toe Oxford shoes handcrafted with full-grain calfskin leather. Built with Goodyear welted construction for longevity, elegance, and timeless style.",
    features: [
      "100% Full-grain imported calfskin leather",
      "Goodyear welted resolable construction",
      "Cushioned leather lining and padded insole",
      "Hand-burnished cognac brown patina"
    ],
    image: "https://images.unsplash.com/photo-1614252235316-8c857d38b5f4?auto=format&fit=crop&w=800&q=80",
    originalPrice: 14796,
    sellingPrice: 11051,
    rating: 4.7,
    reviewCount: 79,
    stock: 10,
    isPopular: false,
    isFeatured: true,
    isNew: false,
    badge: "Handcrafted"
  },
  {
    id: 11,
    name: "TrailMaster Waterproof Hiking Boots",
    category: "Footwear",
    description: "Rugged mid-cut hiking boots designed to tackle rough terrains and wet trails. Features a waterproof seam-sealed membrane and aggressive multi-directional lugs.",
    features: [
      "HydroShield 100% waterproof membrane",
      "Durable split-suede leather and Cordura mesh",
      "Vibram high-grip rubber lugged outsole",
      "Gusseted tongue keeps out dirt and debris"
    ],
    image: "https://images.unsplash.com/photo-1520639888713-7851133b1ed0?auto=format&fit=crop&w=800&q=80",
    originalPrice: 12946,
    sellingPrice: 9156,
    rating: 4.6,
    reviewCount: 134,
    stock: 14,
    isPopular: false,
    isFeatured: false,
    isNew: true,
    badge: "Adventure"
  },
  {
    id: 12,
    name: "BreezeWalk Slip-On Casual Loafers",
    category: "Footwear",
    description: "Effortless casual footwear designed for all-day comfort. Features a stretch-knit upper, memory foam footbed, and featherweight flexible sole.",
    features: [
      "Stretch breathable engineered weave upper",
      "Memory foam dual-density comfort footbed",
      "Ultra-lightweight EVA shock-absorbing sole",
      "Easy slip-on entry with pull tab"
    ],
    image: "https://images.unsplash.com/photo-1560769629-975ec94e6a86?auto=format&fit=crop&w=800&q=80",
    originalPrice: 6010,
    sellingPrice: 4161,
    rating: 4.3,
    reviewCount: 52,
    stock: 30,
    isPopular: false,
    isFeatured: false,
    isNew: false,
    badge: "Sale"
  },

  // --- ACCESSORIES (4 products) ---
  {
    id: 13,
    name: "UrbanNomad Anti-Theft Travel Backpack",
    category: "Accessories",
    description: "The ultimate commute and travel companion. Crafted from waterproof ballistic nylon with hidden zippers, a dedicated 16-inch padded laptop sleeve, and an integrated USB charging port.",
    features: [
      "Water-repellent durable 900D ballistic nylon",
      "Hidden anti-theft back pocket and lockable zippers",
      "Shockproof 16\" laptop and tablet compartments",
      "Breathable air-mesh back padding and luggage strap"
    ],
    image: "https://images.unsplash.com/photo-1553062407-98eeb64c6a62?auto=format&fit=crop&w=800&q=80",
    originalPrice: 7397,
    sellingPrice: 5085,
    rating: 4.8,
    reviewCount: 260,
    stock: 25,
    isPopular: true,
    isFeatured: true,
    isNew: false,
    badge: "Bestseller"
  },
  {
    id: 14,
    name: "Apex Aviator Polarized Sunglasses",
    category: "Accessories",
    description: "Timeless aviator styling built with ultra-light aerospace titanium alloy frames. TAC polarized lenses eliminate glare, enhance contrast, and deliver 100% UV400 eye protection.",
    features: [
      "100% UV400 & Polarized TAC scratch-resistant lenses",
      "Ultra-lightweight aerospace titanium alloy frame",
      "Skin-friendly silicone adjustable nose pads",
      "Includes hard protective shell case and cleaning cloth"
    ],
    image: "https://images.unsplash.com/photo-1511499767150-a48a237f0083?auto=format&fit=crop&w=800&q=80",
    originalPrice: 4253,
    sellingPrice: 2773,
    rating: 4.7,
    reviewCount: 165,
    stock: 40,
    isPopular: false,
    isFeatured: false,
    isNew: true,
    badge: "New"
  },
  {
    id: 15,
    name: "Executive Minimalist RFID Leather Wallet",
    category: "Accessories",
    description: "Slim, pocket-friendly bifold wallet crafted from vegetable-tanned top-grain leather. Built with high-tech RFID-blocking lining to keep personal cards safe from digital skimming.",
    features: [
      "Premium vegetable-tanned top-grain leather",
      "Certified RFID-blocking frequency layer",
      "Holds 8 cards plus cash without bulk",
      "Quick-access thumb card slot on exterior"
    ],
    image: "https://images.unsplash.com/photo-1627123424574-724758594e93?auto=format&fit=crop&w=800&q=80",
    originalPrice: 3698,
    sellingPrice: 2311,
    rating: 4.6,
    reviewCount: 188,
    stock: 50,
    isPopular: true,
    isFeatured: false,
    isNew: false,
    badge: "Special Offer"
  },
  {
    id: 16,
    name: "LUMÉA Atelier Peach-Gold LED Vanity Mirror & Tray",
    category: "Accessories",
    description: "Official Seoul Atelier tabletop vanity mirror crafted in matte peach-pink with a brushed champagne-gold pedestal and warm halo LED ring. Paired with a matching ribbed organizer tray and brush cup.",
    features: [
      "3-tone touch dimmable warm daylight LED halo mirror",
      "Brushed champagne-gold weighted alloy swivel stand",
      "Includes ribbed peach-pink organizer tray & brush holder",
      "USB-C rechargeable battery for cordless vanity styling"
    ],
    image: "assets/images/kbeauty-vanity-mirror.jpg",
    originalPrice: 7499,
    sellingPrice: 5499,
    rating: 4.9,
    reviewCount: 184,
    stock: 18,
    isPopular: true,
    isFeatured: true,
    isNew: true,
    badge: "Official K-Beauty"
  },

  // --- BEAUTY (4 products) ---
  {
    id: 17,
    name: "RadiantGlow Vitamin C Brightening Serum",
    category: "Beauty",
    description: "A potent 20% Vitamin C serum infused with Hyaluronic Acid and Ferulic Acid. Clinically formulated to brighten dark spots, even skin tone, and restore a youthful, dewy complexion.",
    features: [
      "20% Stabilized Vitamin C + Pure Hyaluronic Acid",
      "Fades hyperpigmentation and boosts collagen",
      "Dermatologist tested, 100% vegan & cruelty-free",
      "Fragrance-free and safe for all skin types"
    ],
    image: "https://images.unsplash.com/photo-1620916566398-39f1143ab7be?auto=format&fit=crop&w=800&q=80",
    originalPrice: 3514,
    sellingPrice: 2451,
    rating: 4.9,
    reviewCount: 520,
    stock: 45,
    isPopular: true,
    isFeatured: true,
    isNew: false,
    badge: "Bestseller"
  },
  {
    id: 18,
    name: "HydroPlump Ceramide Moisture Cream",
    category: "Beauty",
    description: "Deeply restorative barrier repair cream packed with 5 essential ceramides, squalane, and soothing green tea extract. Locks in hydration for 48 hours without feeling heavy.",
    features: [
      "Triple Ceramide complex repairs lipid barrier",
      "48-hour continuous moisture retention",
      "Non-comedogenic, won't clog pores",
      "Velvety matte finish under makeup"
    ],
    image: "https://images.unsplash.com/photo-1556228720-195a672e8a03?auto=format&fit=crop&w=800&q=80",
    originalPrice: 2959,
    sellingPrice: 2126,
    rating: 4.7,
    reviewCount: 215,
    stock: 33,
    isPopular: false,
    isFeatured: false,
    isNew: true,
    badge: "New Arrival"
  },
  {
    id: 19,
    name: "Pure Argan Miracle Hair & Scalp Elixir",
    category: "Beauty",
    description: "Cold-pressed 100% organic Moroccan argan oil enriched with Vitamin E. Tames unruly frizz, mends split ends, and nourishes the scalp with deep, non-greasy luster.",
    features: [
      "100% Cold-pressed organic Moroccan argan oil",
      "Instantly seals cuticles to eliminate flyaways",
      "Heat protectant up to 450°F / 230°C",
      "Lightweight non-greasy leave-in formula"
    ],
    image: "https://images.unsplash.com/photo-1608248597359-573539860b86?auto=format&fit=crop&w=800&q=80",
    originalPrice: 2589,
    sellingPrice: 1849,
    rating: 4.6,
    reviewCount: 140,
    stock: 26,
    isPopular: false,
    isFeatured: false,
    isNew: false,
    badge: "Organic"
  },
  {
    id: 20,
    name: "Velvet Luxe Matte Lipstick Trio",
    category: "Beauty",
    description: "A curated trio of universally flattering neutral and rich berry shades. Formulated with jojoba oil and shea butter for an ultra-creamy application that dries to a transfer-resistant matte finish.",
    features: [
      "Trio includes Nude Rose, Warm Terracotta & Deep Berry",
      "12-hour longwear smudge-proof formula",
      "Enriched with nourishing Vitamin E & Shea butter",
      "Weightless velvety feel with zero dry-down flaking"
    ],
    image: "https://images.unsplash.com/photo-1586495777744-4413f21062fa?auto=format&fit=crop&w=800&q=80",
    originalPrice: 3884,
    sellingPrice: 2728,
    rating: 4.8,
    reviewCount: 178,
    stock: 19,
    isPopular: true,
    isFeatured: false,
    isNew: true,
    badge: "Set of 3"
  },

  // --- HOME APPLIANCES (4 products) ---
  {
    id: 21,
    name: "CrispWave Digital Air Fryer 5.8-Quart",
    category: "Home Appliances",
    description: "Cook crispy, golden meals with up to 85% less oil using Rapid Air Circulation 360 technology. Features 8 one-touch cooking presets, digital LED touchscreen, and dishwasher-safe nonstick basket.",
    features: [
      "Large 5.8-Quart capacity serves family of 4 to 6",
      "8 Smart presets: Fries, Poultry, Steak, Seafood & more",
      "PFOA-free nonstick basket is dishwasher safe",
      "Rapid 1700W heating element saves 50% cook time"
    ],
    image: "https://images.unsplash.com/photo-1584269600464-37b1b58a9fe7?auto=format&fit=crop&w=800&q=80",
    originalPrice: 12021,
    sellingPrice: 8322,
    rating: 4.9,
    reviewCount: 460,
    stock: 16,
    isPopular: true,
    isFeatured: true,
    isNew: false,
    badge: "Bestseller"
  },
  {
    id: 22,
    name: "BaristaPro Compact Espresso & Cappuccino Maker",
    category: "Home Appliances",
    description: "Brew café-quality espresso, silky lattes, and frothy cappuccinos at home. Features 20-bar Italian high-pressure pump, rapid thermoblock heating, and a commercial-style steam frothing wand.",
    features: [
      "20-Bar high-pressure pump for rich crema extraction",
      "Rapid Thermoblock heating ready in 35 seconds",
      "Integrated stainless steel steam wand for microfoam",
      "Compact footprint fits under any kitchen cabinet"
    ],
    image: "https://images.unsplash.com/photo-1517668808822-9ebb02f2a0e6?auto=format&fit=crop&w=800&q=80",
    originalPrice: 17570,
    sellingPrice: 12855,
    rating: 4.8,
    reviewCount: 310,
    stock: 10,
    isPopular: true,
    isFeatured: true,
    isNew: false,
    badge: "Staff Pick"
  },
  {
    id: 23,
    name: "RoboSweep Smart Robot Vacuum & Mop",
    category: "Home Appliances",
    description: "Intelligent hands-free cleaning featuring LiDAR laser room navigation, 3000Pa suction power, automatic carpet boost, and smart app scheduling with Alexa & Google Assistant voice support.",
    features: [
      "Precision LiDAR laser mapping with no-go zone setup",
      "Strong 3000Pa suction with 2-in-1 sweeping and mopping",
      "Up to 150-minute runtime with auto-recharge and resume",
      "Smart WiFi app control with room-by-room scheduling"
    ],
    image: "https://images.unsplash.com/photo-1518770660439-4636190af475?auto=format&fit=crop&w=800&q=80",
    originalPrice: 27743,
    sellingPrice: 18495,
    rating: 4.7,
    reviewCount: 224,
    stock: 9,
    isPopular: false,
    isFeatured: false,
    isNew: true,
    badge: "Smart Tech"
  },
  {
    id: 24,
    name: "SteamGlide Cordless Ultrasonic Steam Iron",
    category: "Home Appliances",
    description: "Say goodbye to tangled cords! Delivers 2400W of powerful steam burst with a scratch-resistant ceramic soleplate and 360-degree charging base for rapid wrinkle removal.",
    features: [
      "Cordless design with ultra-fast 5-second reheat dock",
      "Ceramic scratch-resistant non-stick glide soleplate",
      "2400W steam burst removes stubborn creases instantly",
      "Anti-calc and anti-drip self-cleaning system"
    ],
    image: "https://images.unsplash.com/photo-1585338107529-13afc5f02586?auto=format&fit=crop&w=800&q=80",
    originalPrice: 6473,
    sellingPrice: 4623,
    rating: 4.4,
    reviewCount: 88,
    stock: 21,
    isPopular: false,
    isFeatured: false,
    isNew: false,
    badge: "Sale"
  },

  // --- OFFICIAL KOREAN AESTHETIC MAKEUP ACCESSORIES & K-BEAUTY (4 new products) ---
  {
    id: 25,
    name: "LUMÉA Silk-Touch 10-Piece Makeup Brush & Quilted Pouch Set",
    category: "Accessories",
    description: "Posh Korean aesthetic 10-piece micro-fiber makeup brush collection finished with velvet peach-pink handles and champagne-gold ferrules, housed in an official quilted peach-pink travel vanity pouch.",
    features: [
      "10 ultra-soft cruelty-free Korean synthetic taklon bristles",
      "Matte peach-pink ergonomic handles with champagne-gold ferrules",
      "Quilted vegan-leather vanity case with gold double-zipper & emblem",
      "Complete face, contour, blush, highlight, and eye detailing set"
    ],
    image: "assets/images/kbeauty-brush-pouch-set.jpg",
    originalPrice: 5899,
    sellingPrice: 4299,
    rating: 4.9,
    reviewCount: 246,
    stock: 22,
    isPopular: true,
    isFeatured: true,
    isNew: true,
    badge: "K-Beauty Atelier"
  },
  {
    id: 26,
    name: "LUMÉA Velvet Lip & Cheek Duo with Cloud Sponge & Mirror",
    category: "Accessories",
    description: "An official rigid peach-pink & gold presentation box curating two airy velvet lip-and-cheek tints, a latex-free peach cloud blending sponge on a champagne-gold pedestal, and a gold-trimmed pocket mirror.",
    features: [
      "2 Velvet Matte Peach-Rose lip & cheek tints with gold caps",
      "Precision teardrop blending sponge with champagne-gold stand",
      "Slim gold-framed handbag touch-up mirror included",
      "Presented in an official gold-lined rigid collector's gift box"
    ],
    image: "assets/images/kbeauty-lip-cheek-set.jpg",
    originalPrice: 5299,
    sellingPrice: 3899,
    rating: 4.8,
    reviewCount: 192,
    stock: 19,
    isPopular: true,
    isFeatured: true,
    isNew: true,
    badge: "Luxury Gift Box"
  },
  {
    id: 27,
    name: "LUMÉA Peach Velvet Cushion Compact & Rubycell Puff Set",
    category: "Beauty",
    description: "Signature Korean glass-skin cushion compact encased in glossy peach-pink and polished champagne gold. Includes an ultra-plush rubycell ribbon puff and a sealed full-size refill pod.",
    features: [
      "Weightless SPF 50+ PA+++ luminous glass-skin coverage",
      "Glossy peach-pink compact with champagne-gold foil emblem",
      "Antibacterial rubycell ribbon puff for seamless airbrush blend",
      "Includes 1 full-size cushion compact + 1 bonus sealed refill"
    ],
    image: "assets/images/kbeauty-cushion-compact.jpg",
    originalPrice: 4699,
    sellingPrice: 3499,
    rating: 4.9,
    reviewCount: 318,
    stock: 27,
    isPopular: true,
    isFeatured: true,
    isNew: true,
    badge: "Bestseller"
  },
  {
    id: 28,
    name: "LUMÉA Royal Peach-Rose Glass Skin Luxury Gift Set",
    category: "Beauty",
    description: "Official four-piece Korean skincare & makeup-prep ritual boxed in gold-trimmed peach-pink silk packaging. Features Complexion Gel Cream, Rose Essence Serum Dropper, Silk Barrier Lotion, and Travel Tube.",
    features: [
      "4-step Korean glass-skin prep set with Damask Rose & Peptides",
      "Glass jar, serum dropper & sleek peach-pink tubes with gold caps",
      "Gold-framed rigid gift box with embossed LUMÉA foil seal",
      "Dermatologist-tested luminous finish for all skin types"
    ],
    image: "assets/images/lumea-peach-gold-gift-set.jpg",
    originalPrice: 8999,
    sellingPrice: 6499,
    rating: 5.0,
    reviewCount: 154,
    stock: 14,
    isPopular: true,
    isFeatured: true,
    isNew: true,
    badge: "Official Edition"
  }
];

// Reliable SVG Data URI fallback in case any external image link is blocked
const PLACEHOLDER_SVG = "data:image/svg+xml;charset=UTF-8,%3Csvg xmlns='http://www.w3.org/2000/svg' width='600' height='400' viewBox='0 0 600 400'%3E%3Crect fill='%23FFF0F5' width='600' height='400'/%3E%3Cpath fill='%23F8BBD0' d='M250 150a30 30 0 100-60 30 30 0 000 60zm-90 120h280l-85-110-65 80-45-55-85 85z'/%3E%3Ctext fill='%23AD647D' font-family='sans-serif' font-size='20' font-weight='bold' x='50%25' y='320' text-anchor='middle'%3EShopEase Product%3C/text%3E%3C/svg%3E";

// Fallback helper for image tags
function handleImageError(img) {
  if (img && !img.dataset.hasFailed) {
    img.dataset.hasFailed = "true";
    img.src = PLACEHOLDER_SVG;
  }
}

// Category meta information
const CATEGORIES = [
  {
    id: "clothing",
    name: "Clothing",
    title: "Clothing & Apparel",
    description: "Trending fashion, casual essentials, tailored formals & seasonal must-haves.",
    image: "https://images.unsplash.com/photo-1489987707025-afc232f7ea0f?auto=format&fit=crop&w=800&q=80",
    count: 4,
    tags: ["Shirts", "Denim", "Dresses", "Trousers"]
  },
  {
    id: "electronics",
    name: "Electronics",
    title: "Electronics & Gadgets",
    description: "Top rated audio, smartwatches, 4K action cameras & wireless gear.",
    image: "https://images.unsplash.com/photo-1498049794561-7780e7231661?auto=format&fit=crop&w=800&q=80",
    count: 4,
    tags: ["Headphones", "Smartwatches", "Speakers", "Cameras"]
  },
  {
    id: "footwear",
    name: "Footwear",
    title: "Footwear & Shoes",
    description: "Performance running shoes, formal oxfords, trail boots & casual loafers.",
    image: "https://images.unsplash.com/photo-1549298916-b41d501d3772?auto=format&fit=crop&w=800&q=80",
    count: 4,
    tags: ["Sneakers", "Leather", "Boots", "Loafers"]
  },
  {
    id: "accessories",
    name: "Accessories",
    title: "Makeup & Lifestyle Accessories",
    description: "Korean aesthetic makeup brushes, LED vanity mirrors, quilted beauty pouches & travel essentials.",
    image: "assets/images/kbeauty-brush-pouch-set.jpg",
    count: 6,
    tags: ["Makeup Brushes", "Vanity Mirrors", "Beauty Pouches", "Gift Sets"]
  },
  {
    id: "beauty",
    name: "Beauty",
    title: "Korean Beauty & Skincare",
    description: "Official peach-pink & gold K-beauty gift sets, cushion compacts, glass-skin serums & velvet lip tints.",
    image: "assets/images/lumea-peach-gold-gift-set.jpg",
    count: 6,
    tags: ["Gift Sets", "Cushion Compacts", "Serums", "Lip & Cheek"]
  },
  {
    id: "home-appliances",
    name: "Home Appliances",
    title: "Home & Kitchen Appliances",
    description: "Air fryers, espresso makers, smart robotic vacuums & cordless steam irons.",
    image: "https://images.unsplash.com/photo-1556911220-e15b29be8c8f?auto=format&fit=crop&w=800&q=80",
    count: 4,
    tags: ["Air Fryers", "Coffee Makers", "Robot Vacuums", "Steam Irons"]
  }
];

const CATALOG_VERSION = '2026-kbeauty-lumea-v1';

function syncCatalogStorageIfNeeded() {
  if (typeof localStorage === 'undefined') return;
  try {
    if (localStorage.getItem('shopease_catalog_version') !== CATALOG_VERSION) {
      const storedRaw = localStorage.getItem('shopease_products');
      let mergedProducts = JSON.parse(JSON.stringify(PRODUCTS));
      if (storedRaw) {
        const parsed = JSON.parse(storedRaw);
        if (Array.isArray(parsed)) {
          // Preserve any custom admin-added products beyond ID 28
          const customExtras = parsed.filter(p => Number(p.id) > 28);
          mergedProducts = [...mergedProducts, ...customExtras];
        }
      }
      localStorage.setItem('shopease_products', JSON.stringify(mergedProducts));
      localStorage.setItem('shopease_categories', JSON.stringify(CATEGORIES));
      localStorage.setItem('shopease_catalog_version', CATALOG_VERSION);
    }
  } catch (e) {
    // ignore storage errors
  }
}

// Product lookup helper functions
function getAllProducts() {
  syncCatalogStorageIfNeeded();
  if (typeof localStorage !== 'undefined') {
    try {
      const stored = localStorage.getItem('shopease_products');
      if (stored) {
        const parsed = JSON.parse(stored);
        if (Array.isArray(parsed) && parsed.length > 0) {
          return parsed;
        }
      }
    } catch (e) {
      // fallback to default PRODUCTS
    }
  }
  return PRODUCTS;
}

function getAllCategories() {
  syncCatalogStorageIfNeeded();
  if (typeof localStorage !== 'undefined') {
    try {
      const stored = localStorage.getItem('shopease_categories');
      if (stored) {
        const parsed = JSON.parse(stored);
        if (Array.isArray(parsed) && parsed.length > 0) {
          return parsed;
        }
      }
    } catch (e) {
      // fallback to default CATEGORIES
    }
  }
  return CATEGORIES;
}

function getProductById(id) {
  const numericId = parseInt(id, 10);
  return getAllProducts().find(p => p.id === numericId) || null;
}

function getProductsByCategory(categoryName) {
  const prods = getAllProducts();
  if (!categoryName || categoryName.toLowerCase() === 'all') return prods;
  return prods.filter(p => p.category.toLowerCase() === categoryName.toLowerCase());
}

function getFeaturedProducts(limit = 8) {
  return getAllProducts().filter(p => p.isFeatured).slice(0, limit);
}

function getTrendingProducts(limit = 8) {
  return getAllProducts().filter(p => p.isPopular).slice(0, limit);
}

function getNewArrivals(limit = 8) {
  return getAllProducts().filter(p => p.isNew).sort((a, b) => b.id - a.id).slice(0, limit);
}

function getOfferProducts(limit = 12) {
  // In INR, products with savings >= ₹925 (~$10 discount at FBIL benchmark rate)
  return getAllProducts().filter(p => (p.originalPrice - p.sellingPrice) >= 925).slice(0, limit);
}

/**
 * Format numerical amount into Indian Rupee style (en-IN)
 * Examples:
 * - formatPrice(1000)   => '₹1,000'
 * - formatPrice(10000)  => '₹10,000'
 * - formatPrice(100000) => '₹1,00,000'
 * Handles decimal precision when fractions are present (e.g. ₹1,234.50)
 */
function formatPrice(amount) {
  const num = Number(amount) || 0;
  const hasDecimals = num % 1 !== 0;
  const formatted = new Intl.NumberFormat('en-IN', {
    minimumFractionDigits: hasDecimals ? 2 : 0,
    maximumFractionDigits: hasDecimals ? 2 : 0
  }).format(num);
  return `₹${formatted}`;
}

// Calculate discount percentage
function getDiscountPercentage(original, selling) {
  if (!original || original <= selling) return 0;
  return Math.round(((original - selling) / original) * 100);
}

// Export for module or global window use
if (typeof window !== 'undefined') {
  window.CURRENCY_CONFIG = CURRENCY_CONFIG;
  window.PRODUCTS = PRODUCTS;
  window.CATEGORIES = CATEGORIES;
  window.PLACEHOLDER_SVG = PLACEHOLDER_SVG;
  window.handleImageError = handleImageError;
  window.getAllProducts = getAllProducts;
  window.getAllCategories = getAllCategories;
  window.getProductById = getProductById;
  window.getProductsByCategory = getProductsByCategory;
  window.getFeaturedProducts = getFeaturedProducts;
  window.getTrendingProducts = getTrendingProducts;
  window.getNewArrivals = getNewArrivals;
  window.getOfferProducts = getOfferProducts;
  window.formatPrice = formatPrice;
  window.getDiscountPercentage = getDiscountPercentage;
}
