import Link from "next/link";
import { Droplet, MapPin, Phone, Mail, Clock } from "lucide-react";

export default function Footer() {
    return (
        <footer className="bg-slate-950 text-slate-300 border-t border-slate-800">
            <div className="container mx-auto px-4 md:px-6 py-16">
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12">
                    {/* Brand */}
                    <div className="space-y-4">
                        <Link href="/" className="flex items-center gap-2">
                            <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-primary/20 text-primary">
                                <Droplet className="h-6 w-6" />
                            </div>
                            <span className="text-xl font-bold text-white tracking-tight">Om Appliances</span>
                        </Link>
                        <p className="text-sm leading-relaxed text-slate-400">
                            Providing premium 3D RO water purifiers with advanced filtration technology for homes and offices across Gujarat.
                        </p>
                    </div>

                    {/* Quick Links */}
                    <div>
                        <h3 className="text-lg font-semibold text-white mb-6">Quick Links</h3>
                        <ul className="space-y-3 font-medium text-sm">
                            <li><Link href="#products" className="hover:text-primary transition-colors">Our Products</Link></li>
                            <li><Link href="#process" className="hover:text-primary transition-colors">Purification Process</Link></li>
                            <li><Link href="#why-us" className="hover:text-primary transition-colors">Why Choose Us</Link></li>
                            <li><Link href="#reviews" className="hover:text-primary transition-colors">Customer Reviews</Link></li>
                            <li><Link href="#contact" className="hover:text-primary transition-colors">Contact Us</Link></li>
                        </ul>
                    </div>

                    {/* Contact Info */}
                    <div>
                        <h3 className="text-lg font-semibold text-white mb-6">Contact Us</h3>
                        <ul className="space-y-4 text-sm">
                            <li className="flex gap-3">
                                <MapPin className="h-5 w-5 text-primary shrink-0" />
                                <span>Shop No. 5, Main Market, XYZ Road, City, Gujarat 380001</span>
                            </li>
                            <li className="flex gap-3 items-center">
                                <Phone className="h-5 w-5 text-primary shrink-0" />
                                <span>+91 98765 43210</span>
                            </li>
                            <li className="flex gap-3 items-center">
                                <Mail className="h-5 w-5 text-primary shrink-0" />
                                <span>info@omappliances.in</span>
                            </li>
                        </ul>
                    </div>

                    {/* Business Hours */}
                    <div>
                        <h3 className="text-lg font-semibold text-white mb-6">Business Hours</h3>
                        <ul className="space-y-3 text-sm">
                            <li className="flex justify-between items-center border-b border-slate-800 pb-2">
                                <span className="flex items-center gap-2"><Clock className="h-4 w-4" /> Mon - Sat</span>
                                <span>9:00 AM - 8:00 PM</span>
                            </li>
                            <li className="flex justify-between items-center pt-2">
                                <span className="flex items-center gap-2"><Clock className="h-4 w-4 text-slate-500" /> Sunday</span>
                                <span className="text-slate-500">10:00 AM - 2:00 PM</span>
                            </li>
                        </ul>
                    </div>
                </div>

                <div className="mt-16 pt-8 border-t border-slate-800 flex flex-col md:flex-row justify-between items-center gap-4 text-sm text-slate-500">
                    <p>© {new Date().getFullYear()} Om Appliances. All rights reserved.</p>
                    <div className="flex gap-6">
                        <Link href="#" className="hover:text-white transition-colors">Privacy Policy</Link>
                        <Link href="#" className="hover:text-white transition-colors">Terms of Service</Link>
                    </div>
                </div>
            </div>
        </footer>
    );
}
