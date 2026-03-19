"use client";

import { useRef, useState } from "react";
import Link from "next/link";
import { Check, Info, Droplet } from "lucide-react";

const products = [
  {
    id: 1,
    name: "Om PureTech Pro",
    price: "₹14,999",
    imagePlaceholder: "O-Pro",
    color: "from-sky-400 to-blue-600",
    features: ["10-Stage RO+UV+UF", "Mineral Booster", "Smart LED Display", "12L Storage"],
    popular: true,
  },
  {
    id: 2,
    name: "Om AquaSmart",
    price: "₹11,499",
    imagePlaceholder: "O-Smart",
    color: "from-teal-400 to-emerald-600",
    features: ["8-Stage RO+UV", "Active Copper", "Compact Design", "8L Storage"],
    popular: false,
  },
  {
    id: 3,
    name: "Om Crystal Clear",
    price: "₹8,999",
    imagePlaceholder: "O-Clear",
    color: "from-blue-400 to-indigo-600",
    features: ["6-Stage RO", "TDS Controller", "Wall Mountable", "10L Storage"],
    popular: false,
  },
  {
    id: 4,
    name: "Om Commercial Max",
    price: "₹24,999",
    imagePlaceholder: "O-Max",
    color: "from-slate-400 to-slate-600",
    features: ["50L/hr Capacity", "Heavy Duty", "Dual RO Membrane", "Stainless Steel Auto-Flush"],
    popular: false,
  }
];

function TiltCard({ product }: { product: typeof products[0] }) {
  const cardRef = useRef<HTMLDivElement>(null);
  const [rotateX, setRotateX] = useState(0);
  const [rotateY, setRotateY] = useState(0);
  const [glare, setGlare] = useState({ x: 50, y: 50, opacity: 0 });

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!cardRef.current) return;
    const rect = cardRef.current.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;

    // Calculate rotation (-15 to +15 degrees)
    const centerX = rect.width / 2;
    const centerY = rect.height / 2;
    const rotX = ((y - centerY) / centerY) * -15;
    const rotY = ((x - centerX) / centerX) * 15;

    setRotateX(rotX);
    setRotateY(rotY);

    // Calculate glare position
    const glareX = (x / rect.width) * 100;
    const glareY = (y / rect.height) * 100;
    setGlare({ x: glareX, y: glareY, opacity: 1 });
  };

  const handleMouseLeave = () => {
    setRotateX(0);
    setRotateY(0);
    setGlare({ x: 50, y: 50, opacity: 0 });
  };

  return (
    <div className="relative group [perspective:1000px] h-full w-full max-w-[350px] mx-auto shrink-0 snap-center">
      <div
        ref={cardRef}
        onMouseMove={handleMouseMove}
        onMouseLeave={handleMouseLeave}
        style={{
          transform: `rotateX(${rotateX}deg) rotateY(${rotateY}deg)`,
        }}
        className="w-full h-full min-h-[500px] rounded-3xl bg-slate-900/80 border border-slate-800 p-6 flex flex-col transition-all duration-200 ease-out [transform-style:preserve-3d] relative overflow-hidden backdrop-blur-md"
      >
        {/* Dynamic glare effect */}
        <div
          className="absolute inset-0 pointer-events-none transition-opacity duration-300 rounded-3xl z-20 mix-blend-overlay"
          style={{
            background: `radial-gradient(circle at ${glare.x}% ${glare.y}%, rgba(255,255,255,0.4) 0%, rgba(255,255,255,0) 60%)`,
            opacity: glare.opacity,
          }}
        />

        {product.popular && (
          <div className="absolute top-4 right-4 bg-primary text-primary-foreground text-xs font-bold px-3 py-1 rounded-full z-10 shadow-lg transform [transform:translateZ(20px)]">
            Best Seller
          </div>
        )}

        {/* 3D Floating Product Image Placeholder */}
        <div className="relative h-48 w-full mb-6 flex items-center justify-center transform [transform:translateZ(40px)]">
          <div className="absolute inset-0 bg-gradient-to-t from-primary/20 to-transparent blur-2xl rounded-full opacity-50 group-hover:opacity-80 transition-opacity"></div>
          <div className={`w-32 h-40 rounded-2xl bg-gradient-to-br ${product.color} flex flex-col items-center justify-center shadow-2xl relative z-10 border border-white/20`}>
            <Droplet className="w-12 h-12 text-white/80 mb-2" />
            <span className="text-white/90 font-bold text-lg">{product.imagePlaceholder}</span>
          </div>
        </div>

        <div className="flex-1 flex flex-col transform [transform:translateZ(30px)]">
          <h3 className="text-2xl font-bold text-white mb-2">{product.name}</h3>
          <p className="text-xl font-semibold text-primary mb-6">{product.price}</p>

          <ul className="space-y-3 mb-8 flex-1">
            {product.features.map((feature, idx) => (
              <li key={idx} className="flex items-start text-sm text-slate-300">
                <Check className="h-5 w-5 text-primary mr-2 shrink-0" />
                <span>{feature}</span>
              </li>
            ))}
          </ul>

          <div className="flex gap-3 mt-auto">
            <Link href="#contact" className="flex-1 bg-primary hover:bg-primary/90 text-white font-medium py-3 rounded-xl text-center transition-colors shadow-lg shadow-primary/20">
              Buy Now
            </Link>
            <button className="p-3 rounded-xl border border-slate-700 bg-slate-800 hover:bg-slate-700 text-white transition-colors" title="View Details">
              <Info className="h-5 w-5" />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

export default function ProductShowcase() {
  const scrollContainerRef = useRef<HTMLDivElement>(null);

  return (
    <section id="products" className="py-32 bg-slate-950 relative overflow-hidden">
      {/* Decorative background elements */}
      <div className="absolute top-1/4 left-0 w-96 h-96 bg-primary/10 rounded-full blur-[120px] pointer-events-none"></div>
      <div className="absolute bottom-1/4 right-0 w-96 h-96 bg-blue-600/10 rounded-full blur-[120px] pointer-events-none"></div>

      <div className="container px-4 md:px-6 z-10 relative">
        <div className="flex flex-col items-center justify-center space-y-4 text-center mb-16">
          <div className="inline-flex items-center rounded-full border border-primary/30 bg-primary/10 px-3 py-1 text-sm font-medium text-primary backdrop-blur-sm mb-4">
            <Droplet className="mr-2 h-4 w-4" /> Next-Gen Hydration
          </div>
          <h2 className="text-4xl font-bold tracking-tighter text-white sm:text-5xl md:text-6xl">Our Premium Purifiers</h2>
          <p className="max-w-[700px] text-slate-400 md:text-xl">Discover our range of advanced RO purifiers designed for every need, carefully engineered for ultimate purity.</p>
        </div>

        {/* Custom 3D Carousel / Scroll area */}
        <div className="relative w-full pb-10">
          <div
            ref={scrollContainerRef}
            className="flex overflow-x-auto gap-6 sm:gap-8 pb-10 px-4 md:px-10 snap-x snap-mandatory [scrollbar-width:none] [-ms-overflow-style:none] [&::-webkit-scrollbar]:hidden justify-start xl:justify-center"
          >
            {products.map((product) => (
              <TiltCard key={product.id} product={product} />
            ))}
          </div>

          {/* Scroll indicators */}
          <div className="absolute bottom-0 left-0 right-0 flex justify-center gap-2 pointer-events-none xl:hidden">
            {products.map((_, i) => (
              <div key={i} className={`h-1.5 rounded-full transition-all duration-300 ${i === 0 ? "w-8 bg-primary" : "w-2 bg-slate-700"}`} />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
