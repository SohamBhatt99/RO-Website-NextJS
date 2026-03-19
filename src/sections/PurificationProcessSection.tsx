"use client";

import { useRef, useEffect } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/dist/ScrollTrigger";
import { Filter, Layers, Droplets, Zap, Sparkles, ArrowDown } from "lucide-react";

if (typeof window !== "undefined") {
    gsap.registerPlugin(ScrollTrigger);
}

const stages = [
    { id: 1, title: "Sediment Filter", description: "Removes visible dirt and sand.", Icon: Filter, color: "bg-slate-700" },
    { id: 2, title: "Carbon Filter", description: "Absorbs chlorine and organics.", Icon: Layers, color: "bg-slate-600" },
    { id: 3, title: "RO Membrane", description: "Eliminates dissolved impurities.", Icon: Droplets, color: "bg-blue-500", glow: true },
    { id: 4, title: "UV Purification", description: "Deactivates bacteria and viruses.", Icon: Zap, color: "bg-purple-500" },
    { id: 5, title: "Mineral Booster", description: "Restores essential minerals.", Icon: Sparkles, color: "bg-emerald-500" },
];

export default function PurificationProcess() {
    const containerRef = useRef<HTMLDivElement>(null);

    useEffect(() => {
        const ctx = gsap.context(() => {
            // Create a continuous flowing water animation (droplets moving left to right)
            gsap.to(".water-droplet", {
                x: "800px", // arbitrary large distance to simulate continuous flow
                ease: "none",
                duration: 3,
                stagger: {
                    each: 0.6,
                    repeat: -1
                }
            });

            // Scroll animation for stages entrance
            gsap.from(".process-stage", {
                y: 60,
                opacity: 0,
                stagger: 0.2,
                duration: 0.8,
                ease: "back.out(1.5)",
                scrollTrigger: {
                    trigger: containerRef.current,
                    start: "top 70%",
                }
            });
        }, containerRef);

        return () => ctx.revert();
    }, []);

    return (
        <section ref={containerRef} id="process" className="py-24 bg-slate-900 border-t border-slate-800 relative xl:overflow-visible overflow-hidden">
            <div className="container px-4 md:px-6 relative z-10">
                <div className="flex flex-col items-center justify-center space-y-4 text-center mb-24">
                    <h2 className="text-3xl font-bold tracking-tighter text-white sm:text-4xl md:text-5xl">Water Purification Process</h2>
                    <div className="h-1 w-20 bg-primary rounded-full mt-4 mb-2"></div>
                    <p className="max-w-[700px] text-slate-400 md:text-lg">Discover how we transform tap water into crystal clear, pure hydration in 5 advanced stages.</p>
                </div>

                <div className="relative max-w-6xl mx-auto">
                    {/* Animated Connecting Line Pipeline - Desktop Only */}
                    <div className="absolute top-[40px] left-[10%] right-[10%] h-2 bg-slate-800 rounded-full hidden md:block overflow-hidden shadow-inner">
                        {/* Droplets container inside pipeline */}
                        <div className="absolute inset-0 w-full h-full flex items-center">
                            {[...Array(8)].map((_, i) => (
                                <div
                                    key={i}
                                    className="water-droplet absolute left-[-100px] w-16 h-2 bg-gradient-to-r from-transparent via-primary to-transparent blur-[1px] opacity-80"
                                    style={{ marginLeft: i * -150 }}
                                />
                            ))}
                        </div>
                    </div>

                    <div className="relative grid grid-cols-1 md:grid-cols-5 gap-12 md:gap-4">
                        {stages.map((stage, index) => {
                            const Icon = stage.Icon;
                            return (
                                <div key={stage.id} className="process-stage flex flex-col items-center text-center relative z-10 group mt-4 md:mt-0">
                                    <div className="mb-6 relative">
                                        <div className={`w-20 h-20 rounded-2xl flex items-center justify-center shadow-xl transition-all duration-300 group-hover:-translate-y-2 ${stage.color} ${stage.glow ? 'shadow-primary/50 border-2 border-primary' : 'border border-slate-700/50'}`}>
                                            <Icon className={`w-10 h-10 text-white ${stage.glow ? 'drop-shadow-[0_0_8px_rgba(255,255,255,0.8)]' : ''}`} />
                                        </div>
                                        {/* Process Step Number */}
                                        <div className="absolute -top-3 -right-3 w-8 h-8 rounded-full bg-slate-950 border border-slate-700 flex items-center justify-center text-sm font-bold text-slate-300 shadow-lg">
                                            {stage.id}
                                        </div>
                                    </div>

                                    <h3 className="text-lg font-bold text-white mb-2">{stage.title}</h3>
                                    <p className="text-sm text-slate-400">{stage.description}</p>

                                    {/* Mobile connecting arrow */}
                                    {index < stages.length - 1 && (
                                        <div className="md:hidden absolute -bottom-10 text-slate-700 mt-2">
                                            <ArrowDown className="w-6 h-6 animate-bounce text-primary/50" />
                                        </div>
                                    )}
                                </div>
                            );
                        })}
                    </div>
                </div>
            </div>
        </section>
    );
}
