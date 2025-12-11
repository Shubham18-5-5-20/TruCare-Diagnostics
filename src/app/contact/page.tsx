"use client";

import React from "react";
import { Mail, MapPin, Phone, Clock } from "lucide-react";
import { COMPANY_INFO } from "@/lib/data";

export default function ContactPage() {
    return (
        <div className="min-h-screen bg-slate-50 pt-20 pb-20">
            <div className="container mx-auto px-4">
                <h1 className="text-4xl font-bold text-center text-slate-900 mb-12">Contact Us</h1>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-5xl mx-auto">
                    {/* Info Card */}
                    <div className="bg-white rounded-2xl shadow-sm border border-slate-100 p-8">
                        <h2 className="text-2xl font-bold mb-6">Get in Touch</h2>
                        <div className="space-y-6">
                            <div className="flex items-start gap-4">
                                <div className="w-12 h-12 bg-primary/10 rounded-full flex items-center justify-center text-primary shrink-0">
                                    <MapPin className="w-5 h-5" />
                                </div>
                                <div>
                                    <h3 className="font-semibold text-slate-900 mb-1">Visit Us</h3>
                                    <p className="text-slate-600 leading-relaxed">{COMPANY_INFO.address}</p>
                                </div>
                            </div>

                            <div className="flex items-start gap-4">
                                <div className="w-12 h-12 bg-primary/10 rounded-full flex items-center justify-center text-primary shrink-0">
                                    <Phone className="w-5 h-5" />
                                </div>
                                <div>
                                    <h3 className="font-semibold text-slate-900 mb-1">Call Us</h3>
                                    <a href={`tel:${COMPANY_INFO.phone}`} className="text-slate-600 hover:text-primary transition-colors">
                                        {COMPANY_INFO.phone}
                                    </a>
                                </div>
                            </div>

                            <div className="flex items-start gap-4">
                                <div className="w-12 h-12 bg-primary/10 rounded-full flex items-center justify-center text-primary shrink-0">
                                    <Clock className="w-5 h-5" />
                                </div>
                                <div>
                                    <h3 className="font-semibold text-slate-900 mb-1">Opening Hours</h3>
                                    <p className="text-slate-600">{COMPANY_INFO.hours}</p>
                                </div>
                            </div>

                            <div className="flex items-start gap-4">
                                <div className="w-12 h-12 bg-primary/10 rounded-full flex items-center justify-center text-primary shrink-0">
                                    <Mail className="w-5 h-5" />
                                </div>
                                <div>
                                    <h3 className="font-semibold text-slate-900 mb-1">Email</h3>
                                    <a href={`mailto:${COMPANY_INFO.email}`} className="text-slate-600 hover:text-primary transition-colors">
                                        {COMPANY_INFO.email}
                                    </a>
                                </div>
                            </div>
                        </div>
                    </div>

                    {/* Map Card */}
                    <div className="bg-white rounded-2xl shadow-sm border border-slate-100 p-2 overflow-hidden h-[400px] md:h-auto">
                        <iframe
                            src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3430.347781075677!2d76.7865!3d30.7046!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x390fec7d6b3!2sSector%2032!5e0!3m2!1sen!2sin!4v1600000000000!5m2!1sen!2sin"
                            width="100%"
                            height="100%"
                            style={{ border: 0, borderRadius: '1rem' }}
                            allowFullScreen={true}
                            loading="lazy"
                            referrerPolicy="no-referrer-when-downgrade"
                        />
                    </div>
                </div>
            </div>
        </div>
    );
}
