"use client";

import { useRef } from "react";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";
import { ScrollTrigger } from "gsap/dist/ScrollTrigger";
import { ShieldCheck, Wrench, IndianRupee, HeartHandshake } from "lucide-react";

if (typeof window !== "undefined") {
    gsap.registerPlugin(ScrollTrigger);
}

const features = [
    {
        title: "100% Pure RO Water",
        description: "Advanced multi-stage RO, UV, and UF purification ensuring every single drop is safe, sweet, and perfectly pure.",
        Icon: ShieldCheck,
        color: "from-sky-500 to-blue-600"
    },
    {
        title: "Professional Installation",
        description: "Expert technicians ensure seamless setup within 24 hours of purchase, following all safety and quality protocols.",
        Icon: Wrench,
        color: "from-emerald-400 to-teal-600"
    },
    {
        title: "Affordable Pricing",
        description: "Premium quality purification that fits your budget. We believe pure water is a necessity, not luxury.",
        Icon: IndianRupee,
        color: "from-amber-400 to-orange-500"
    },
    {
        title: "Trusted Local Service",
        description: "Fast, reliable after-sales service right at your doorstep. We are always just a phone call away.",
        Icon: HeartHandshake,
        color: "from-purple-400 to-pink-600"
    }
];

export default function WhyChooseUs() {
    const sectionRef = useRef<HTMLDivElement>(null);

    useGSAP(() => {
        gsap.fromTo(
            ".feature-card",
            {
                y: 100,
                opacity: 0,
                rotationX: -15
            },
            {
                y: 0,
                opacity: 1,
                rotationX: 0,
                duration: 0.8,
                stagger: 0.2,
                ease: "back.out(1.2)",
                scrollTrigger: {
                    trigger: sectionRef.current,
                    start: "top 75%",
                }
            }
        );

        gsap.fromTo(
            ".why-title",
            { opacity: 0, y: 30 },
            {
                opacity: 1,
                y: 0,
                duration: 1,
                ease: "power2.out",
                scrollTrigger: {
                    trigger: sectionRef.current,
                    start: "top 80%",
                }
            }
        );
    }, { scope: sectionRef });

    return (
        <section ref={sectionRef} id="why-us" className="py-24 bg-slate-950 relative overflow-hidden">
            {/* Decorative floating grids */}
            <div className="absolute inset-0 bg-[linear-gradient(rgba(255,255,255,0.03)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.03)_1px,transparent_1px)] bg-[size:64px_64px] [mask-image:radial-gradient(ellipse_60%_60%_at_50%_50%,#000_70%,transparent_100%)]"></div>

            <div className="container px-4 md:px-6 z-10 relative">
                <div className="flex flex-col items-center justify-center space-y-4 text-center mb-20 why-title">
                    <h2 className="text-3xl font-bold tracking-tighter text-white sm:text-4xl md:text-5xl">Why Choose Om Appliances</h2>
                    <div className="h-1 w-20 bg-primary rounded-full mt-4 mb-2"></div>
                    <p className="max-w-[700px] text-slate-400 md:text-lg">Experience the difference with our industry-leading purification technology and unmatched customer service.</p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
                    {features.map((feature, index) => {
                        const Icon = feature.Icon;
                        return (
                            <div
                                key={index}
                                className="feature-card relative group p-8 rounded-3xl bg-slate-900/50 backdrop-blur-sm border border-slate-800 hover:border-slate-700 transition-all duration-300 hover:-translate-y-2 hover:shadow-2xl hover:shadow-primary/5 perspective-1000 transform-style-3d"
                            >
                                {/* Animated glow on hover */}
                                <div className="absolute inset-0 bg-gradient-to-br from-white/5 to-transparent opacity-0 group-hover:opacity-100 rounded-3xl transition-opacity duration-300 pointer-events-none"></div>

                                <div className={`inline-flex h-16 w-16 items-center justify-center rounded-2xl bg-gradient-to-br ${feature.color} mb-6 shadow-lg shadow-black/20 transform group-hover:scale-110 transition-transform duration-300`}>
                                    <Icon className="h-8 w-8 text-white drop-shadow-sm" />
                                </div>

                                <h3 className="text-xl font-bold text-white mb-3 tracking-tight">{feature.title}</h3>
                                <p className="text-slate-400 leading-relaxed text-sm">{feature.description}</p>
                            </div>
                        );
                    })}
                </div>
            </div>
        </section>
    );
}
