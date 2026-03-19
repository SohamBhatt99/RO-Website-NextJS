"use client";

import { useState } from "react";
import { Phone, Mail, MapPin, Send } from "lucide-react";

export default function Contact() {
    const [isSubmitting, setIsSubmitting] = useState(false);
    const [isSuccess, setIsSuccess] = useState(false);

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        setIsSubmitting(true);
        // Simulate API call
        setTimeout(() => {
            setIsSubmitting(false);
            setIsSuccess(true);
            setTimeout(() => setIsSuccess(false), 3000);
        }, 1500);
    };

    return (
        <section id="contact" className="py-24 bg-slate-950 border-t border-slate-800">
            <div className="container px-4 md:px-6">
                <div className="flex flex-col items-center justify-center space-y-4 text-center mb-16">
                    <h2 className="text-3xl font-bold tracking-tighter text-white sm:text-4xl md:text-5xl">Get in Touch</h2>
                    <div className="h-1 w-20 bg-primary rounded-full mt-4 mb-2"></div>
                    <p className="max-w-[700px] text-slate-400 md:text-lg">Need a new RO purifier or service for your existing one? We're here to help.</p>
                </div>

                <div className="grid lg:grid-cols-5 gap-8 lg:gap-12">
                    {/* Contact Details & Map */}
                    <div className="lg:col-span-2 space-y-8">
                        <div className="p-8 rounded-3xl bg-slate-900 border border-slate-800">
                            <h3 className="text-2xl font-bold text-white mb-6">Contact Information</h3>
                            <ul className="space-y-6">
                                <li className="flex items-start gap-4">
                                    <div className="p-3 bg-primary/10 rounded-xl text-primary shrink-0">
                                        <Phone className="h-6 w-6" />
                                    </div>
                                    <div>
                                        <p className="text-white font-medium">Phone / WhatsApp</p>
                                        <p className="text-slate-400 mt-1">+91 98765 43210</p>
                                    </div>
                                </li>
                                <li className="flex items-start gap-4">
                                    <div className="p-3 bg-primary/10 rounded-xl text-primary shrink-0">
                                        <Mail className="h-6 w-6" />
                                    </div>
                                    <div>
                                        <p className="text-white font-medium">Email Address</p>
                                        <p className="text-slate-400 mt-1">info@omappliances.in</p>
                                    </div>
                                </li>
                                <li className="flex items-start gap-4">
                                    <div className="p-3 bg-primary/10 rounded-xl text-primary shrink-0">
                                        <MapPin className="h-6 w-6" />
                                    </div>
                                    <div>
                                        <p className="text-white font-medium">Store Location</p>
                                        <p className="text-slate-400 mt-1 leading-relaxed">Shop No. 5, Main Market, XYZ Road, City, Gujarat 380001</p>
                                    </div>
                                </li>
                            </ul>
                        </div>

                        {/* Map Placeholder */}
                        <div className="h-[300px] rounded-3xl border border-slate-800 overflow-hidden relative group bg-slate-900">
                            {/* Optional: Replace with actual Google Maps iframe */}
                            <iframe
                                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d117498.94821867184!2d72.48422709289264!3d23.029828236166547!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x395e848aba5bd449%3A0x4fcedd11614f6516!2sAhmedabad%2C%20Gujarat!5e0!3m2!1sen!2sin!4v1709403565165!5m2!1sen!2sin"
                                width="100%"
                                height="100%"
                                style={{ border: 0, filter: "invert(90%) hue-rotate(180deg) contrast(80%) grayscale(50%)" }}
                                allowFullScreen={false}
                                loading="lazy"
                                referrerPolicy="no-referrer-when-downgrade"
                                className="transition-transform duration-700 group-hover:scale-105"
                            ></iframe>
                        </div>
                    </div>

                    {/* Contact Form */}
                    <div className="lg:col-span-3">
                        <div className="p-8 md:p-10 rounded-3xl bg-slate-900 border border-slate-800 h-full">
                            <h3 className="text-2xl font-bold text-white mb-2">Send an Enquiry</h3>
                            <p className="text-slate-400 mb-8">Fill out the form below and we'll get back to you shortly.</p>

                            <form onSubmit={handleSubmit} className="space-y-6">
                                <div className="grid sm:grid-cols-2 gap-6">
                                    <div className="space-y-2">
                                        <label htmlFor="name" className="text-sm font-medium text-slate-300">Full Name</label>
                                        <input required id="name" type="text" className="w-full h-12 rounded-xl bg-slate-950 border border-slate-800 px-4 text-white focus:outline-none focus:ring-2 focus:ring-primary/50 focus:border-primary transition-all" placeholder="John Doe" />
                                    </div>
                                    <div className="space-y-2">
                                        <label htmlFor="phone" className="text-sm font-medium text-slate-300">Phone Number</label>
                                        <input required id="phone" type="tel" className="w-full h-12 rounded-xl bg-slate-950 border border-slate-800 px-4 text-white focus:outline-none focus:ring-2 focus:ring-primary/50 focus:border-primary transition-all" placeholder="+91 90000 00000" />
                                    </div>
                                </div>

                                <div className="space-y-2">
                                    <label htmlFor="subject" className="text-sm font-medium text-slate-300">Subject</label>
                                    <select id="subject" className="w-full h-12 rounded-xl bg-slate-950 border border-slate-800 px-4 text-slate-300 focus:outline-none focus:ring-2 focus:ring-primary/50 focus:border-primary transition-all appearance-none cursor-pointer">
                                        <option value="new">Enquiry for New Purifier</option>
                                        <option value="service">Service/Repair Request</option>
                                        <option value="amc">Annual Maintenance Contract</option>
                                        <option value="other">Other Queries</option>
                                    </select>
                                </div>

                                <div className="space-y-2">
                                    <label htmlFor="message" className="text-sm font-medium text-slate-300">Message</label>
                                    <textarea required id="message" rows={4} className="w-full rounded-xl bg-slate-950 border border-slate-800 p-4 text-white focus:outline-none focus:ring-2 focus:ring-primary/50 focus:border-primary transition-all resize-none" placeholder="Tell us about your requirement..."></textarea>
                                </div>

                                <button
                                    type="submit"
                                    disabled={isSubmitting}
                                    className="w-full h-14 rounded-xl bg-primary hover:bg-primary/90 text-white font-medium flex items-center justify-center gap-2 transition-all shadow-lg shadow-primary/20 hover:-translate-y-1 disabled:opacity-70 disabled:hover:translate-y-0"
                                >
                                    {isSubmitting ? (
                                        <div className="h-5 w-5 rounded-full border-2 border-white/30 border-t-white animate-spin"></div>
                                    ) : isSuccess ? (
                                        "Message Sent Successfully"
                                    ) : (
                                        <>Send Request <Send className="h-4 w-4" /></>
                                    )}
                                </button>
                            </form>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
}
