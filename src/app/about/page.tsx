"use client";

import React from "react";
import { STAFF } from "@/lib/data";
import { CheckCircle } from "lucide-react";

export default function AboutPage() {
    return (
        <div className="min-h-screen bg-white">
            {/* Hero */}
            <div className="bg-slate-50 py-20 border-b border-slate-100">
                <div className="container mx-auto px-4 text-center">
                    <h1 className="text-4xl font-bold text-slate-900 mb-6">About TruCare</h1>
                    <p className="text-xl text-slate-600 max-w-3xl mx-auto leading-relaxed">
                        We are a leading diagnostic centre in Chandigarh dedicated to providing accurate, reliable, and timely reports.
                        Founded with a vision to make quality healthcare diagnostics accessible to all.
                    </p>
                </div>
            </div>

            <div className="container mx-auto px-4 py-20">
                {/* Facility / Why Us */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center mb-20">
                    <div>
                        <div className="rounded-2xl overflow-hidden shadow-2xl rotate-2 hover:rotate-0 transition-transform duration-500">
                            <img
                                src="https://images.unsplash.com/photo-1579684385127-1ef15d508118?q=80&w=1000&auto=format&fit=crop"
                                alt="Laboratory"
                                className="w-full h-auto object-cover"
                            />
                        </div>
                    </div>
                    <div>
                        <h2 className="text-3xl font-bold text-slate-900 mb-6">Why Choose Us?</h2>
                        <div className="space-y-4">
                            {[
                                "NABL Accredited Lab",
                                "State-of-the-art 4D Ultrasound Machines",
                                "Strict Hygiene & ISO Protocols",
                                "Digital Reports via Email/WhatsApp",
                                "Experienced Radiologists & Pathologists"
                            ].map(item => (
                                <div key={item} className="flex items-center gap-3">
                                    <CheckCircle className="w-6 h-6 text-primary flex-shrink-0" />
                                    <span className="text-lg text-slate-700">{item}</span>
                                </div>
                            ))}
                        </div>
                    </div>
                </div>

                {/* Staff */}
                <div className="mb-20">
                    <h2 className="text-3xl font-bold text-slate-900 mb-10 text-center">Meet Our Medical Team</h2>
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                        {STAFF.map((doctor) => (
                            <div key={doctor.id} className="bg-slate-50 rounded-2xl p-6 text-center hover:bg-white hover:shadow-lg transition-all border border-slate-100">
                                <div className="w-24 h-24 bg-slate-200 rounded-full mx-auto mb-4 overflow-hidden">
                                    {/* Placeholder for doctor image */}
                                    <div className="w-full h-full flex items-center justify-center text-slate-400 font-bold text-2xl">
                                        {doctor.name.charAt(0)}
                                    </div>
                                </div>
                                <h3 className="text-xl font-bold text-slate-900">{doctor.name}</h3>
                                <p className="text-primary font-medium mb-2">{doctor.role}</p>
                                <p className="text-sm text-slate-500">{doctor.qualification}</p>
                                <p className="text-sm text-slate-500">{doctor.experience} Experience</p>
                            </div>
                        ))}
                    </div>
                </div>
            </div>
        </div>
    );
}
