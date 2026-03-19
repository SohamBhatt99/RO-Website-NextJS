"use client";

import { useRef } from "react";
import HeroScene from "@/three/HeroScene";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";

export default function HeroSection() {
    const containerRef = useRef<HTMLDivElement>(null);

    useGSAP(() => {
        const tl = gsap.timeline();

        tl.fromTo(
            ".hero-title",
            { opacity: 0, y: 50 },
            { opacity: 1, y: 0, duration: 1, ease: "power3.out", delay: 0.2 }
        )
            .fromTo(
                ".hero-subtitle",
                { opacity: 0, y: 30 },
                { opacity: 1, y: 0, duration: 1, ease: "power3.out" },
                "-=0.6"
            )
            .fromTo(
                ".hero-buttons",
                { opacity: 0, y: 30 },
                { opacity: 1, y: 0, duration: 0.8, ease: "power3.out" },
                "-=0.6"
            );
    }, { scope: containerRef });

    return (
        <section ref={containerRef} id="hero" className="min-h-screen pt-20 flex items-center justify-center relative bg-gradient-to-b from-slate-950 to-slate-900 overflow-hidden">
            {/* 3D Background with model */}
            <HeroScene />

            {/* Decorative Grid Overlay */}
            <div className="absolute inset-0 z-0 bg-[url('/bg-grid.svg')] bg-center [mask-image:linear-gradient(180deg,white,rgba(255,255,255,0))] mix-blend-overlay opacity-30"></div>

            <div className="container relative px-4 md:px-6 z-10 grid lg:grid-cols-2 gap-10 items-center h-full my-auto mt-20 lg:mt-0">
                <div className="text-left space-y-8 lg:pt-0 pb-20">
                    <h1 className="hero-title text-5xl sm:text-6xl md:text-7xl font-bold tracking-tighter text-white leading-[1.1]">
                        Pure Water.<br />
                        <span className="text-transparent bg-clip-text bg-gradient-to-r from-sky-400 to-blue-600 drop-shadow-sm filter">
                            Pure Life.
                        </span>
                    </h1>
                    <p className="hero-subtitle max-w-[500px] text-lg text-slate-300 md:text-xl leading-relaxed">
                        High quality RO water purifiers for homes and offices. Experience the future of hydration with advanced multi-stage filtration technology.
                    </p>
                    <div className="hero-buttons flex flex-col sm:flex-row gap-4 pt-4">
                        <button className="inline-flex h-12 items-center justify-center rounded-xl bg-primary px-8 text-base font-semibold text-primary-foreground shadow-lg shadow-primary/20 transition-all hover:bg-primary/90 hover:-translate-y-1">
                            View Products
                        </button>
                        <button className="inline-flex h-12 items-center justify-center rounded-xl border border-slate-700 bg-background/30 backdrop-blur-md px-8 text-base font-semibold text-white shadow-sm transition-all hover:bg-white/10 hover:-translate-y-1">
                            Contact Us
                        </button>
                    </div>
                </div>

                {/* Empty div for the 3D model to occupy the right side on desktop */}
                <div className="hidden lg:block h-[600px] pointer-events-none"></div>
            </div>
        </section>
    );
}
