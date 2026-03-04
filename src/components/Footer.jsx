import { Leaf, Instagram, Facebook, Twitter, MapPin, Phone, Mail } from 'lucide-react';
import { FaWhatsapp } from 'react-icons/fa';
import { Link } from 'react-router-dom';

export default function Footer() {
    return (
        <footer id="contact" className="bg-stone-950 text-stone-300 pt-20 pb-10">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 border-b border-stone-800 pb-16">
                    {/* Brand & About */}
                    <div className="lg:col-span-1">
                        <div className="flex items-center mb-6">
                            <Leaf className="h-8 w-8 text-[var(--color-sage)]" />
                            <span className="ml-2 text-2xl font-bold text-white tracking-tight">
                                VanyaEx<span className="text-[var(--color-sage)]">.</span>
                            </span>
                        </div>
                        <p className="text-stone-400 mb-6 leading-relaxed">
                            Elevating outdoor spaces with premier landscape design and maintaining pristine outdoor environments. We build living art curated for life.
                        </p>
                    </div>

                    {/* Quick Links */}
                    <div>
                        <h4 className="text-white text-lg font-semibold mb-6">Quick Links</h4>
                        <ul className="space-y-4">
                            <li><Link to="/" className="hover:text-[var(--color-sage)] transition-colors">Home</Link></li>
                            <li><Link to="/services" className="hover:text-[var(--color-sage)] transition-colors">Services</Link></li>
                            <li><Link to="/portfolio" className="hover:text-[var(--color-sage)] transition-colors">Portfolio</Link></li>
                            <li><Link to="/gallery" className="hover:text-[var(--color-sage)] transition-colors">Plant Gallery</Link></li>
                        </ul>
                    </div>

                    {/* Services List */}
                    <div>
                        <h4 className="text-white text-lg font-semibold mb-6">Our Services</h4>
                        <ul className="space-y-4">
                            <li className="text-stone-400 cursor-default hover:text-stone-300">Landscape Design</li>
                            <li className="text-stone-400 cursor-default hover:text-stone-300">Lawn Maintenance</li>
                            <li className="text-stone-400 cursor-default hover:text-stone-300">Irrigation Systems</li>
                            <li className="text-stone-400 cursor-default hover:text-stone-300">Plants Supply</li>
                        </ul>
                    </div>

                    {/* Contact Info */}
                    <div>
                        <h4 className="text-white text-lg font-semibold mb-6">Contact Us</h4>
                        <ul className="space-y-4">
                            <li className="flex items-start gap-3">
                                <MapPin className="w-5 h-5 text-[var(--color-sage)] shrink-0 mt-0.5" />
                                <span>Kadiam<br />East Godavari, Andhra Pradesh, India - 533126</span>
                            </li>
                            <li className="flex items-center gap-3">
                                <Phone className="w-5 h-5 text-[var(--color-sage)] shrink-0" />
                                <a href="tel:9848030797" className="hover:text-white transition-colors">9848030797</a>
                            </li>
                            <li className="flex items-center gap-3">
                                <Mail className="w-5 h-5 text-[var(--color-sage)] shrink-0" />
                                <a href="mailto:svvsnmurthy14@gmail.com" className="hover:text-white transition-colors">svvsnmurthy14@gmail.com</a>
                            </li>
                            <li className="flex items-center gap-3 pt-2">
                                <a href="https://wa.me/919848030797" target="_blank" rel="noopener noreferrer" className="flex items-center gap-3 hover:text-white transition-colors group">
                                    <div className="w-8 h-8 rounded-full bg-stone-900 flex items-center justify-center group-hover:bg-[#25D366] transition-colors">
                                        <FaWhatsapp className="w-4 h-4 text-stone-300 group-hover:text-white" />
                                    </div>
                                    <span>Message on WhatsApp</span>
                                </a>
                            </li>
                        </ul>
                    </div>
                </div>

                <div className="pt-8 flex flex-col md:flex-row justify-between items-center text-stone-500 text-sm">
                    <p>&copy; {new Date().getFullYear()} VanyaEx Landscaping. All rights reserved.</p>
                    <div className="flex space-x-6 mt-4 md:mt-0">
                        <a href="#" className="hover:text-stone-300">Privacy Policy</a>
                        <a href="#" className="hover:text-stone-300">Terms of Service</a>
                    </div>
                </div>
            </div>
        </footer>
    );
}
