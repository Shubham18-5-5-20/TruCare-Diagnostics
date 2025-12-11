"use client";

import React from "react";
import Link from "next/link";
import { Mail, MapPin, Phone, Clock } from "lucide-react";
import { COMPANY_INFO } from "@/lib/data";

export function Footer() {
    const currentYear = new Date().getFullYear();

    return (
        <footer className="bg-slate-900 text-slate-200 py-12">
            <div className="container mx-auto px-4 grid grid-cols-1 md:grid-cols-3 gap-8">
                {/* Brand */}
                <div className="space-y-4">
                    <div className="flex items-center gap-2">
                        <div className="w-8 h-8 bg-primary rounded-lg flex items-center justify-center text-white font-bold">
                            T
                        </div>
                        <span className="text-xl font-bold text-white">
                            {COMPANY_INFO.name}
                        </span>
                    </div>
                    <p className="text-sm text-slate-400 max-w-xs">
                        Trusted diagnostic services with state-of-the-art technology and compassionate care.
                    </p>
                </div>

                {/* Quick Links */}
                <div>
                    <h3 className="text-white font-semibold mb-4">Quick Links</h3>
                    <ul className="space-y-2 text-sm">
                        <li><Link href="/services" className="hover:text-primary transition-colors">Our Services</Link></li>
                        <li><Link href="/book" className="hover:text-primary transition-colors">Book Appointment</Link></li>
                        <li><Link href="/about" className="hover:text-primary transition-colors">About Us</Link></li>
                        <li><Link href="/contact" className="hover:text-primary transition-colors">Contact</Link></li>
                    </ul>
                </div>

                {/* Contact */}
                <div>
                    <h3 className="text-white font-semibold mb-4">Contact Info</h3>
                    <ul className="space-y-3 text-sm">
                        <li className="flex items-start gap-3">
                            <MapPin className="w-5 h-5 text-primary shrink-0" />
                            <span>{COMPANY_INFO.address}</span>
                        </li>
                        <li className="flex items-center gap-3">
                            <Phone className="w-5 h-5 text-primary shrink-0" />
                            <a href={`tel:${COMPANY_INFO.phone}`} className="hover:text-white transition-colors">
                                {COMPANY_INFO.phone}
                            </a>
                        </li>
                        <li className="flex items-center gap-3">
                            <Mail className="w-5 h-5 text-primary shrink-0" />
                            <a href={`mailto:${COMPANY_INFO.email}`} className="hover:text-white transition-colors">
                                {COMPANY_INFO.email}
                            </a>
                        </li>
                        <li className="flex items-center gap-3">
                            <Clock className="w-5 h-5 text-primary shrink-0" />
                            <span>{COMPANY_INFO.hours}</span>
                        </li>
                    </ul>
                </div>
            </div>

            <div className="container mx-auto px-4 mt-8 pt-8 border-t border-slate-800 text-center text-xs text-slate-500">
                &copy; {currentYear} {COMPANY_INFO.name}. All rights reserved.
            </div>
        </footer>
    );
}
