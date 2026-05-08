import { useState, useEffect } from "react";

const brandColors = {
  Toyota: { from: "#EB0A1E", to: "#8B0000", accent: "#EB0A1E" },
  BMW: { from: "#0066B1", to: "#003D6B", accent: "#0066B1" },
  Mercedes: { from: "#848484", to: "#1a1a1a", accent: "#C0C0C0" },
  Ford: { from: "#003476", to: "#001A3A", accent: "#003476" },
  Honda: { from: "#CC0000", to: "#800000", accent: "#CC0000" },
  Hyundai: { from: "#002C5F", to: "#001430", accent: "#002C5F" },
  Audi: { from: "#BB0A21", to: "#6B000F", accent: "#BB0A21" },
  Tesla: { from: "#CC0000", to: "#333333", accent: "#E31937" },
  Porsche: { from: "#AE8000", to: "#5C4400", accent: "#D4A017" },
  Lamborghini: { from: "#C8A951", to: "#1a1a1a", accent: "#C8A951" },
  Chevrolet: { from: "#D4AF37", to: "#8B7355", accent: "#D4AF37" },
  Kia: { from: "#BB162B", to: "#6B000F", accent: "#BB162B" },
};

const cars = [
  {
    id: 1, brand: "Toyota", name: "Corolla", year: 2024, price: 24500,
    fuel: "Petrol", transmission: "Automatic", mileage: "32 mpg",
    range: null, category: "Budget",
    description: "The world's best-selling sedan — reliable, fuel-efficient, and packed with modern safety tech.",
    specs: { engine: "1.8L 4-Cylinder", horsepower: "139 hp", torque: "126 lb-ft", seats: 5, drive: "FWD", topSpeed: "112 mph" },
  },
  {
    id: 2, brand: "Honda", name: "Civic", year: 2024, price: 27200,
    fuel: "Petrol", transmission: "CVT", mileage: "36 mpg",
    range: null, category: "Budget",
    description: "A sporty compact with a turbocharged engine, sleek lines, and class-leading interior refinement.",
    specs: { engine: "1.5L Turbo 4-Cyl", horsepower: "158 hp", torque: "177 lb-ft", seats: 5, drive: "FWD", topSpeed: "137 mph" },
  },
  {
    id: 3, brand: "Hyundai", name: "Elantra", year: 2024, price: 22000,
    fuel: "Petrol", transmission: "IVT", mileage: "33 mpg",
    range: null, category: "Budget",
    description: "Bold angular styling and a roomy cabin make this one of the sharpest-looking compacts on the road.",
    specs: { engine: "2.0L 4-Cylinder", horsepower: "147 hp", torque: "132 lb-ft", seats: 5, drive: "FWD", topSpeed: "115 mph" },
  },
  {
    id: 4, brand: "Kia", name: "K5", year: 2024, price: 28900,
    fuel: "Petrol", transmission: "Automatic", mileage: "31 mpg",
    range: null, category: "Budget",
    description: "Sleek fastback silhouette with available AWD and a turbocharged punch that defies its price tag.",
    specs: { engine: "1.6L Turbo 4-Cyl", horsepower: "180 hp", torque: "195 lb-ft", seats: 5, drive: "AWD", topSpeed: "130 mph" },
  },
  {
    id: 5, brand: "Ford", name: "Mustang GT", year: 2024, price: 42500,
    fuel: "Petrol", transmission: "Manual / Auto", mileage: "18 mpg",
    range: null, category: "Mid-Range",
    description: "An American icon reborn — roaring V8, rear-wheel drive drama, and a legacy that never gets old.",
    specs: { engine: "5.0L V8", horsepower: "450 hp", torque: "410 lb-ft", seats: 4, drive: "RWD", topSpeed: "155 mph" },
  },
  {
    id: 6, brand: "BMW", name: "3 Series", year: 2024, price: 48900,
    fuel: "Petrol", transmission: "Automatic", mileage: "26 mpg",
    range: null, category: "Mid-Range",
    description: "The benchmark sports sedan — razor-sharp handling, a driver-focused cockpit, and effortless luxury.",
    specs: { engine: "2.0L TwinPower Turbo", horsepower: "255 hp", torque: "295 lb-ft", seats: 5, drive: "RWD/xDrive", topSpeed: "155 mph" },
  },
  {
    id: 7, brand: "Audi", name: "A4", year: 2024, price: 45000,
    fuel: "Petrol", transmission: "S tronic", mileage: "24 mpg",
    range: null, category: "Mid-Range",
    description: "Quattro AWD, virtual cockpit, and an interior so precise it feels like a German watch.",
    specs: { engine: "2.0L TFSI Turbo", horsepower: "261 hp", torque: "273 lb-ft", seats: 5, drive: "Quattro AWD", topSpeed: "155 mph" },
  },
  {
    id: 8, brand: "Chevrolet", name: "Camaro SS", year: 2024, price: 43900,
    fuel: "Petrol", transmission: "6-Speed Manual", mileage: "16 mpg",
    range: null, category: "Mid-Range",
    description: "Pure muscle car attitude — wide stance, throaty exhaust, and a V8 that demands respect.",
    specs: { engine: "6.2L V8", horsepower: "455 hp", torque: "455 lb-ft", seats: 4, drive: "RWD", topSpeed: "165 mph" },
  },
  {
    id: 9, brand: "Tesla", name: "Model 3", year: 2024, price: 40240,
    fuel: "Electric", transmission: "Single-Speed", mileage: null,
    range: "358 mi", category: "Mid-Range",
    description: "Redefining what a sedan can be — ludicrous acceleration, minimalist interior, and zero emissions.",
    specs: { engine: "Dual Motor EV", horsepower: "358 hp", torque: "390 lb-ft", seats: 5, drive: "AWD", topSpeed: "145 mph" },
  },
  {
    id: 10, brand: "Mercedes", name: "S-Class", year: 2024, price: 114900,
    fuel: "Petrol / Hybrid", transmission: "9G-TRONIC", mileage: "22 mpg",
    range: null, category: "Luxury",
    description: "The pinnacle of automotive luxury — MBUX Hyperscreen, massaging seats, and boulevard presence.",
    specs: { engine: "3.0L Inline-6 Turbo", horsepower: "429 hp", torque: "384 lb-ft", seats: 5, drive: "4MATIC AWD", topSpeed: "155 mph" },
  },
  {
    id: 11, brand: "Porsche", name: "911 Carrera", year: 2024, price: 124400,
    fuel: "Petrol", transmission: "PDK 8-Speed", mileage: "18 mpg",
    range: null, category: "Luxury",
    description: "Sixty years of perfection — rear-engine magic, flat-six howl, and impossible everyday usability.",
    specs: { engine: "3.0L Twin-Turbo Flat-6", horsepower: "379 hp", torque: "331 lb-ft", seats: 4, drive: "RWD", topSpeed: "182 mph" },
  },
  {
    id: 12, brand: "Lamborghini", name: "Huracán EVO", year: 2024, price: 261274,
    fuel: "Petrol", transmission: "7-Speed LDF", mileage: "14 mpg",
    range: null, category: "Luxury",
    description: "V10 symphonic violence wrapped in angular Italian sculpture. There is nothing else quite like this.",
    specs: { engine: "5.2L V10 NA", horsepower: "631 hp", torque: "443 lb-ft", seats: 2, drive: "AWD", topSpeed: "202 mph" },
  },
];

const allBrands = ["All", ...new Set(cars.map((c) => c.brand))];

function CarSVG({ brand }) {
  const col = brandColors[brand] || { from: "#333", to: "#111", accent: "#888" };
  return (
    <svg viewBox="0 0 320 160" xmlns="http://www.w3.org/2000/svg" className="w-full h-full">
      <defs>
        <linearGradient id={`g-${brand}`} x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor={col.from} stopOpacity="0.9" />
          <stop offset="100%" stopColor={col.to} stopOpacity="1" />
        </linearGradient>
        <radialGradient id={`r-${brand}`} cx="50%" cy="40%" r="60%">
          <stop offset="0%" stopColor={col.accent} stopOpacity="0.3" />
          <stop offset="100%" stopColor={col.to} stopOpacity="0" />
        </radialGradient>
      </defs>
      <rect width="320" height="160" fill={`url(#g-${brand})`} />
      <ellipse cx="160" cy="80" rx="140" ry="60" fill={`url(#r-${brand})`} />
      {/* Car body */}
      <g transform="translate(40, 45)">
        {/* Main body */}
        <rect x="20" y="40" width="200" height="42" rx="6" fill="rgba(255,255,255,0.12)" />
        {/* Roof */}
        <path d="M55 40 Q70 10 110 8 L150 8 Q185 10 195 40Z" fill="rgba(255,255,255,0.18)" />
        {/* Windows */}
        <path d="M65 38 Q72 16 105 14 L135 14 Q155 16 162 38Z" fill={col.accent} opacity="0.4" />
        {/* Wheels */}
        <circle cx="60" cy="82" r="18" fill="rgba(0,0,0,0.5)" />
        <circle cx="60" cy="82" r="11" fill="rgba(255,255,255,0.15)" />
        <circle cx="60" cy="82" r="5" fill={col.accent} opacity="0.7" />
        <circle cx="180" cy="82" r="18" fill="rgba(0,0,0,0.5)" />
        <circle cx="180" cy="82" r="11" fill="rgba(255,255,255,0.15)" />
        <circle cx="180" cy="82" r="5" fill={col.accent} opacity="0.7" />
        {/* Headlight */}
        <ellipse cx="218" cy="55" rx="8" ry="4" fill={col.accent} opacity="0.9" />
        {/* Taillight */}
        <rect x="20" y="50" width="6" height="10" rx="2" fill={col.accent} opacity="0.8" />
        {/* Ground reflection */}
        <rect x="20" y="100" width="200" height="4" rx="2" fill="rgba(255,255,255,0.06)" />
      </g>
      {/* Brand name watermark */}
      <text x="160" y="148" textAnchor="middle" fill="rgba(255,255,255,0.2)" fontSize="11" fontFamily="Georgia, serif" letterSpacing="4" fontWeight="600">
        {brand.toUpperCase()}
      </text>
    </svg>
  );
}

function Badge({ label, color }) {
  const styles = {
    Budget: "bg-emerald-500/20 text-emerald-300 border border-emerald-500/30",
    "Mid-Range": "bg-amber-500/20 text-amber-300 border border-amber-500/30",
    Luxury: "bg-purple-500/20 text-purple-300 border border-purple-500/30",
    Electric: "bg-cyan-500/20 text-cyan-300 border border-cyan-500/30",
  };
  return (
    <span className={`text-xs px-2 py-0.5 rounded-full font-medium ${styles[label] || "bg-white/10 text-white/60 border border-white/20"}`}>
      {label}
    </span>
  );
}

function CarCard({ car, onClick }) {
  const accent = brandColors[car.brand]?.accent || "#fff";
  return (
    <div
      onClick={() => onClick(car)}
      className="group relative bg-white/5 border border-white/10 rounded-2xl overflow-hidden cursor-pointer transition-all duration-300 hover:-translate-y-1 hover:border-white/25 hover:shadow-2xl hover:shadow-black/40"
      style={{ backdropFilter: "blur(10px)" }}
    >
      {/* Car image */}
      <div className="relative h-44 overflow-hidden">
        <CarSVG brand={car.brand} />
        <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent" />
        <div className="absolute top-3 left-3 flex gap-1.5">
          <Badge label={car.category} />
          {car.fuel === "Electric" && <Badge label="Electric" />}
        </div>
        <div className="absolute top-3 right-3 text-xs font-mono text-white/40 bg-black/30 px-2 py-0.5 rounded-full">
          {car.year}
        </div>
      </div>

      {/* Content */}
      <div className="p-4">
        <div className="flex items-start justify-between mb-1">
          <div>
            <p className="text-xs tracking-widest uppercase mb-0.5" style={{ color: accent }}>
              {car.brand}
            </p>
            <h3 className="text-white font-semibold text-lg leading-tight">{car.name}</h3>
          </div>
          <div className="text-right">
            <p className="text-white font-bold text-lg">${car.price.toLocaleString()}</p>
          </div>
        </div>

        <p className="text-white/50 text-xs mt-2 leading-relaxed line-clamp-2">{car.description}</p>

        <div className="mt-3 pt-3 border-t border-white/8 flex gap-4 text-xs text-white/40">
          <span>⛽ {car.fuel}</span>
          <span>⚙️ {car.transmission.split(" ")[0]}</span>
          <span>📍 {car.mileage || car.range}</span>
        </div>
      </div>

      {/* Hover accent line */}
      <div
        className="absolute bottom-0 left-0 right-0 h-0.5 opacity-0 group-hover:opacity-100 transition-opacity duration-300"
        style={{ background: `linear-gradient(90deg, transparent, ${accent}, transparent)` }}
      />
    </div>
  );
}

function Modal({ car, onClose }) {
  useEffect(() => {
    const handler = (e) => e.key === "Escape" && onClose();
    window.addEventListener("keydown", handler);
    return () => window.removeEventListener("keydown", handler);
  }, [onClose]);

  if (!car) return null;
  const accent = brandColors[car.brand]?.accent || "#fff";
  const col = brandColors[car.brand] || { from: "#333", to: "#111" };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4"
      style={{ background: "rgba(0,0,0,0.85)", backdropFilter: "blur(8px)" }}
      onClick={onClose}
    >
      <div
        className="relative w-full max-w-2xl bg-[#111] border border-white/15 rounded-3xl overflow-hidden shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header image */}
        <div className="relative h-52 overflow-hidden">
          <CarSVG brand={car.brand} />
          <div className="absolute inset-0 bg-gradient-to-t from-[#111] via-transparent to-transparent" />
          <button
            onClick={onClose}
            className="absolute top-4 right-4 w-8 h-8 rounded-full bg-black/50 border border-white/20 flex items-center justify-center text-white/70 hover:text-white transition-colors text-sm"
          >
            ✕
          </button>
          <div className="absolute bottom-4 left-6">
            <p className="text-xs tracking-widest uppercase mb-0.5" style={{ color: accent }}>{car.brand}</p>
            <h2 className="text-white text-2xl font-bold">{car.name}</h2>
          </div>
        </div>

        {/* Body */}
        <div className="p-6">
          <div className="flex items-center justify-between mb-4">
            <div className="flex gap-2">
              <Badge label={car.category} />
              {car.fuel === "Electric" && <Badge label="Electric" />}
            </div>
            <p className="text-white text-2xl font-bold">${car.price.toLocaleString()}</p>
          </div>

          <p className="text-white/60 text-sm leading-relaxed mb-5">{car.description}</p>

          {/* Specs grid */}
          <div className="grid grid-cols-3 gap-3">
            {[
              { label: "Engine", value: car.specs.engine },
              { label: "Horsepower", value: car.specs.horsepower },
              { label: "Torque", value: car.specs.torque },
              { label: "Drive", value: car.specs.drive },
              { label: "Top Speed", value: car.specs.topSpeed },
              { label: "Seats", value: car.specs.seats },
              { label: "Fuel", value: car.fuel },
              { label: "Transmission", value: car.transmission },
              { label: car.mileage ? "Mileage" : "Range", value: car.mileage || car.range },
            ].map((s) => (
              <div key={s.label} className="bg-white/5 border border-white/10 rounded-xl p-3">
                <p className="text-white/40 text-xs mb-1">{s.label}</p>
                <p className="text-white text-xs font-semibold leading-tight">{s.value}</p>
              </div>
            ))}
          </div>

          {/* CTA */}
          <button
            className="mt-5 w-full py-3 rounded-xl font-semibold text-sm text-white transition-all duration-200 hover:brightness-110 hover:scale-[1.01]"
            style={{ background: `linear-gradient(135deg, ${col.from}, ${col.to})` }}
          >
            Book a Test Drive →
          </button>
        </div>
      </div>
    </div>
  );
}

export default function App() {
  const [activeCategory, setActiveCategory] = useState("All");
  const [activeBrand, setActiveBrand] = useState("All");
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedCar, setSelectedCar] = useState(null);
  const [loaded, setLoaded] = useState(false);

  useEffect(() => { setLoaded(true); }, []);

  const filtered = cars.filter((c) => {
    const catMatch = activeCategory === "All" || c.category === activeCategory;
    const brandMatch = activeBrand === "All" || c.brand === activeBrand;
    const searchMatch = searchQuery === "" || 
        c.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
        c.brand.toLowerCase().includes(searchQuery.toLowerCase()) ||
        c.year.toString().includes(searchQuery);
    return catMatch && brandMatch && searchMatch;
});

  const categories = ["All", "Budget", "Mid-Range", "Luxury"];

  const categoryCount = (cat) =>
    cat === "All" ? cars.length : cars.filter((c) => c.category === cat).length;

  return (
    <div
      className="min-h-screen text-white"
      style={{
        background: "linear-gradient(135deg, #0a0a0f 0%, #0f0f1a 40%, #0a0a0f 100%)",
        fontFamily: "'Georgia', 'Times New Roman', serif",
      }}
    >
      {/* Grain overlay */}
      <div
        className="fixed inset-0 pointer-events-none opacity-20"
        style={{
          backgroundImage: `url("data:image/svg+xml,%3Csvg viewBox='0 0 256 256' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noise'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noise)'/%3E%3C/svg%3E")`,
        }}
      />

      {/* NAV */}
      <nav className="fixed top-0 left-0 right-0 z-40 border-b border-white/8" style={{ background: "rgba(10,10,15,0.85)", backdropFilter: "blur(20px)" }}>
        <div className="max-w-7xl mx-auto px-6 h-14 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <div className="w-7 h-7 rounded-full bg-gradient-to-br from-amber-400 to-amber-700 flex items-center justify-center">
              <span className="text-xs font-bold text-black">V</span>
            </div>
            <span className="text-sm font-semibold tracking-widest uppercase text-white/90">Vertex Motors</span>
          </div>
          <div className="hidden md:flex items-center gap-6 text-xs text-white/50 tracking-wider uppercase">
            <a href="#fleet" className="hover:text-white/80 transition-colors">Fleet</a>
            <a href="#" className="hover:text-white/80 transition-colors">Finance</a>
            <a href="#" className="hover:text-white/80 transition-colors">About</a>
            <button className="px-4 py-1.5 bg-amber-500 text-black rounded-full font-bold text-xs hover:bg-amber-400 transition-colors">
              Contact
            </button>
          </div>
        </div>
      </nav>

      {/* HERO */}
      <section className="relative pt-28 pb-20 px-6 overflow-hidden">
        {/* Background accent */}
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[600px] h-[400px] opacity-10 pointer-events-none"
          style={{ background: "radial-gradient(ellipse, #D4A017 0%, transparent 70%)" }} />

        <div className={`max-w-4xl mx-auto text-center transition-all duration-1000 ${loaded ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"}`}>
          <p className="text-amber-400/80 text-xs tracking-[0.3em] uppercase mb-4 font-sans">Est. 2010 · Dubai, UAE</p>
          <h1 className="text-5xl md:text-7xl font-bold leading-tight mb-5" style={{ letterSpacing: "-0.02em" }}>
            Where Every Drive
            <br />
            <span className="text-transparent bg-clip-text" style={{ backgroundImage: "linear-gradient(135deg, #D4A017, #F5C842, #D4A017)" }}>
              Becomes Legend.
            </span>
          </h1>
          <p className="text-white/45 text-base md:text-lg max-w-xl mx-auto leading-relaxed mb-8 font-sans">
            From sensible commuters to exotic supercars — curated, certified, and ready for the road.
          </p>
          <div className="flex items-center justify-center gap-4">
            <a
              href="#fleet"
              className="px-7 py-3 rounded-full font-semibold text-sm text-black transition-all duration-200 hover:scale-105 hover:brightness-110"
              style={{ background: "linear-gradient(135deg, #D4A017, #F5C842)", fontFamily: "sans-serif" }}
            >
              Browse Fleet →
            </a>
            <button className="px-7 py-3 rounded-full font-semibold text-sm text-white/70 border border-white/15 hover:border-white/30 hover:text-white transition-all duration-200 font-sans">
              Book Test Drive
            </button>
          </div>

          {/* Stats */}
          <div className="mt-14 grid grid-cols-3 gap-6 max-w-sm mx-auto">
            {[["12+", "Models"], ["8", "Brands"], ["100%", "Certified"]].map(([n, l]) => (
              <div key={l}>
                <p className="text-2xl font-bold text-amber-400">{n}</p>
                <p className="text-white/40 text-xs font-sans uppercase tracking-widest">{l}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* FLEET */}
      <section id="fleet" className="px-6 pb-20">
        <div className="max-w-7xl mx-auto">
          {/* Section title */}
          <div className="mb-8">
            <p className="text-amber-400/60 text-xs tracking-widest uppercase font-sans mb-1">Our Collection</p>
            <h2 className="text-2xl font-bold text-white">Available Vehicles</h2>
          </div>

          {/* Filters */}
          <div className="flex flex-col md:flex-row md:items-center gap-4 mb-8">
            {/* Search Bar */}
<div className="relative">
    <span className="absolute left-3 top-1/2 -translate-y-1/2 text-white/30 text-sm">
        🔍
    </span>
    <input
        type="text"
        placeholder="Search by name, brand, year..."
        value={searchQuery}
        onChange={(e) => setSearchQuery(e.target.value)}
        className="pl-8 pr-10 py-2 rounded-full bg-white/5 border border-white/10 text-white/80 text-xs font-sans outline-none placeholder-white/25 hover:border-white/20 focus:border-amber-500/50 focus:bg-white/8 transition-all duration-200 w-64"
    />
    {searchQuery && (
        <button
            onClick={() => setSearchQuery("")}
            className="absolute right-3 top-1/2 -translate-y-1/2 text-white/30 hover:text-white/70 transition-colors text-xs"
        >
            ✕
        </button>
    )}
</div>
            {/* Category tabs */}
            <div className="flex gap-2 p-1 rounded-full border border-white/10 bg-white/5 self-start" style={{ backdropFilter: "blur(10px)" }}>
              {categories.map((cat) => (
                <button
                  key={cat}
                  onClick={() => setActiveCategory(cat)}
                  className={`px-4 py-1.5 rounded-full text-xs font-semibold transition-all duration-200 font-sans ${
                    activeCategory === cat
                      ? "bg-amber-500 text-black shadow-lg"
                      : "text-white/50 hover:text-white/80"
                  }`}
                >
                  {cat} <span className="opacity-60">({categoryCount(cat)})</span>
                </button>
              ))}
            </div>

            {/* Brand filter */}
            <select
              value={activeBrand}
              onChange={(e) => setActiveBrand(e.target.value)}
              className="px-4 py-2 rounded-full bg-white/5 border border-white/10 text-white/70 text-xs font-sans outline-none cursor-pointer hover:border-white/20 transition-colors"
              style={{ backdropFilter: "blur(10px)" }}
            >
              {allBrands.map((b) => (
                <option key={b} value={b} className="bg-[#111] text-white">{b}</option>
              ))}
            </select>

            <p className="text-white/30 text-xs font-sans ml-auto hidden md:block">
              {filtered.length} vehicle{filtered.length !== 1 ? "s" : ""} found
            </p>
          </div>

          {/* Grid */}
          {filtered.length > 0 ? (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-5">
              {filtered.map((car) => (
                <CarCard key={car.id} car={car} onClick={setSelectedCar} />
              ))}
            </div>
          ) : (
            <div className="text-center py-20 text-white/30 font-sans">
    <p className="text-4xl mb-3">🔍</p>
    <p>No vehicles match <span className="text-amber-400/60">"{searchQuery || activeCategory}"</span></p>
    <button
        onClick={() => { setSearchQuery(""); setActiveCategory("All"); setActiveBrand("All"); }}
        className="mt-4 px-4 py-2 rounded-full border border-white/10 text-xs hover:border-amber-500/50 hover:text-amber-400 transition-all duration-200"
    >
        Clear all filters
    </button>
</div>
          )}
        </div>
      </section>

      {/* FOOTER */}
      <footer className="border-t border-white/8 px-6 py-10">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-8">
            <div>
              <div className="flex items-center gap-2 mb-3">
                <div className="w-6 h-6 rounded-full bg-gradient-to-br from-amber-400 to-amber-700 flex items-center justify-center">
                  <span className="text-xs font-bold text-black">V</span>
                </div>
                <span className="font-bold tracking-widest uppercase text-sm">Vertex Motors</span>
              </div>
              <p className="text-white/35 text-xs leading-relaxed font-sans">
                Premium certified vehicles for every budget. Trusted by thousands of drivers across the UAE.
              </p>
            </div>
            <div>
              <p className="text-white/60 text-xs uppercase tracking-widest mb-3 font-sans">Contact</p>
              <div className="space-y-1.5 text-white/35 text-xs font-sans">
                <p>📍 Sheikh Zayed Road, Dubai, UAE</p>
                <p>📞 +971 4 000 0000</p>
                <p>✉️ sales@vertexmotors.ae</p>
                <p>🕐 Mon–Sat: 9am – 7pm</p>
              </div>
            </div>
            <div>
              <p className="text-white/60 text-xs uppercase tracking-widest mb-3 font-sans">Follow Us</p>
              <div className="flex gap-3">
                {["Instagram", "Twitter", "YouTube", "LinkedIn"].map((s) => (
                  <button
                    key={s}
                    className="px-3 py-1.5 rounded-full border border-white/10 text-white/40 text-xs hover:border-amber-500/50 hover:text-amber-400 transition-all duration-200 font-sans"
                  >
                    {s[0]}
                  </button>
                ))}
              </div>
            </div>
          </div>
          <div className="border-t border-white/8 pt-5 text-center text-white/20 text-xs font-sans">
            © 2024 Vertex Motors. All rights reserved.
          </div>
        </div>
      </footer>

      {/* MODAL */}
      {selectedCar && <Modal car={selectedCar} onClose={() => setSelectedCar(null)} />}
    </div>
  );
}
