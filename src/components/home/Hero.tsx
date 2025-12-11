"use client";

import React from "react";
import Link from "next/link";
import { motion, useScroll, useTransform } from "framer-motion";
import { Phone, ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/Button";
import { COMPANY_INFO } from "@/lib/data";

export function Hero() {
    const { scrollY } = useScroll();
    const y1 = useTransform(scrollY, [0, 500], [0, 200]);
    const opacity = useTransform(scrollY, [0, 300], [1, 0]);

    return (
        <div className="relative h-[90vh] min-h-[600px] flex items-center overflow-hidden bg-slate-900">
            {/* Parallax Background */}
            <motion.div
                style={{ y: y1, opacity }}
                className="absolute inset-0 z-0"
            >
                <div
                    className="absolute inset-0 bg-cover bg-center opacity-40"
                    style={{ backgroundImage: "url('https://images.unsplash.com/photo-1519494026892-80bbd2d6fd0d?q=80&w=2000&auto=format&fit=crop')" }}
                />
                <div className="absolute inset-0 bg-gradient-to-r from-slate-900 via-slate-900/80 to-transparent" />
            </motion.div>

            {/* Content */}
            <div className="container mx-auto px-4 relative z-10 pt-20">
                <motion.div
                    initial={{ opacity: 0, y: 30 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.8, ease: "easeOut" }}
                    className="max-w-2xl text-white"
                >
                    <div className="flex items-center gap-2 mb-6">
                        <span className="px-3 py-1 bg-primary/20 text-primary border border-primary/30 rounded-full text-xs font-semibold uppercase tracking-wider backdrop-blur-sm">
                            Advanced Diagnostic Centre
                        </span>
                        <span className="px-3 py-1 bg-white/10 text-white border border-white/20 rounded-full text-xs font-semibold backdrop-blur-sm">
                            ISO Certified
                        </span>
                    </div>

                    <h1 className="text-5xl md:text-6xl lg:text-7xl font-bold leading-tight mb-6">
                        Trusted Diagnostics <br />
                        <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary to-teal-400">
                            For Your Family
                        </span>
                    </h1>

                    <p className="text-lg md:text-xl text-slate-300 mb-8 max-w-xl leading-relaxed">
                        Accurate reports, compassionate care, and advanced technology.
                        Experience healthcare that puts you first.
                    </p>

                    <div className="flex flex-col sm:flex-row gap-4">
                        <Link href="/book">
                            <Button size="lg" className="w-full sm:w-auto shadow-xl shadow-primary/20">
                                Book Appointment
                            </Button>
                        </Link>
                        <a href={`tel:${COMPANY_INFO.phone}`}>
                            <Button variant="outline" size="lg" className="w-full sm:w-auto border-white/20 text-white hover:bg-white/10 hover:text-white">
                                <Phone className="w-4 h-4 mr-2" />
                                Call {COMPANY_INFO.phone}
                            </Button>
                        </a>
                    </div>

                    <div className="mt-12 flex items-center gap-8 text-sm text-slate-400">
                        <div className="flex items-center gap-2">
                            <div className="w-2 h-2 rounded-full bg-green-500 animate-pulse" />
                            Open Today: {COMPANY_INFO.hours}
                        </div>
                        <div className="flex items-center gap-2">
                            <ArrowRight className="w-4 h-4 text-primary" />
                            Same Day Reports
                        </div>
                    </div>
                </motion.div>
            </div>

            {/* Decorative Gradient Blob */}
            <div className="absolute top-1/2 -right-20 w-[500px] h-[500px] bg-primary/20 rounded-full blur-3xl pointer-events-none" />
        </div>
    );
}
