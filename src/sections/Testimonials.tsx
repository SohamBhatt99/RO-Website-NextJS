"use client";

import { Star, Quote } from "lucide-react";

const reviews = [
    {
        id: 1,
        name: "Ramesh Patel",
        location: "Ahmedabad",
        text: "The Om AquaSmart changed everything for us. The water tastes sweet and pure, and the installation was very professional. Highly recommended!",
        rating: 5,
    },
    {
        id: 2,
        name: "Sanjay Desai",
        location: "Surat",
        text: "Excellent service! We've been using their Commercial Max for our office for a year now. Not a single issue and prompt after-sales support.",
        rating: 5,
    },
    {
        id: 3,
        name: "Kavita Sharma",
        location: "Vadodara",
        text: "Affordable and premium looking. It fits perfectly in my modular kitchen. The RO+UV+UF purification makes me feel safe.",
        rating: 5,
    },
    {
        id: 4,
        name: "Amit Joshi",
        location: "Rajkot",
        text: "The water quality has significantly improved. The 10-stage purification gives us peace of mind for our kids' health.",
        rating: 5,
    }
];

export default function Testimonials() {
    return (
        <section id="reviews" className="py-24 bg-slate-950 border-t border-slate-800 relative overflow-hidden">
            {/* Background ambient lighting */}
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-full h-[500px] bg-primary/5 rounded-[100%] blur-[100px] pointer-events-none"></div>

            <div className="container px-4 md:px-6 relative z-10">
                <div className="flex flex-col items-center justify-center space-y-4 text-center mb-16">
                    <div className="inline-flex flex-col items-center">
                        <Quote className="h-10 w-10 text-primary/40 mb-4" />
                        <h2 className="text-3xl font-bold tracking-tighter text-white sm:text-4xl md:text-5xl">Our Happy Customers</h2>
                    </div>
                    <p className="max-w-[700px] text-slate-400 md:text-lg">Join thousands of families across Gujarat who trust Om Appliances.</p>
                </div>

                {/* Floating CSS 3D Testimonials */}
                <div className="relative w-full h-[600px] md:h-[500px] flex items-center justify-center perspective-1000">
                    <div className="preserve-3d relative w-full h-full flex items-center justify-center pb-20">
                        {reviews.map((review, i) => {
                            return (
                                <div
                                    key={review.id}
                                    className="absolute w-[260px] md:w-[320px] p-6 rounded-3xl bg-slate-900 border border-slate-700/50 shadow-2xl backdrop-blur-md animate-orbit preserve-3d"
                                    style={{
                                        animationDelay: `-${(i / reviews.length) * 30}s`
                                    }}
                                >
                                    <div className="flex mb-4">
                                        {[...Array(review.rating)].map((_, i) => (
                                            <Star key={i} className="h-4 w-4 text-primary fill-primary" />
                                        ))}
                                    </div>
                                    <p className="text-slate-300 text-sm mb-6 leading-relaxed italic">&ldquo;{review.text}&rdquo;</p>
                                    <div className="flex items-center gap-3">
                                        <div className="h-10 w-10 rounded-full bg-primary/20 flex items-center justify-center text-primary font-bold shrink-0">
                                            {review.name.charAt(0)}
                                        </div>
                                        <div>
                                            <p className="text-white font-semibold text-sm">{review.name}</p>
                                            <p className="text-slate-500 text-xs">{review.location}</p>
                                        </div>
                                    </div>
                                </div>
                            );
                        })}

                        {/* Center glowing orb */}
                        <div className="absolute w-32 h-32 bg-primary/20 rounded-full blur-xl animate-pulse flex items-center justify-center">
                            <div className="w-16 h-16 bg-primary/40 rounded-full blur-md"></div>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
}
