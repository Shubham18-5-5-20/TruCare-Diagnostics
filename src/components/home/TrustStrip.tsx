"use client";

import React from "react";
import { motion } from "framer-motion";
import { ShieldCheck, UserCheck, Clock, Award } from "lucide-react";

const TRUST_ITEMS = [
    {
        icon: UserCheck,
        label: "Happy Patients",
        value: "15k+",
    },
    {
        icon: ShieldCheck,
        label: "NABL Accredited",
        value: "Certified",
    },
    {
        icon: Clock,
        label: "Fast Reports",
        value: "24hrs",
    },
    {
        icon: Award,
        label: "Experience",
        value: "15 Yrs",
    },
];

export function TrustStrip() {
    return (
        <section className="bg-slate-900 border-t border-slate-800 py-12">
            <div className="container mx-auto px-4">
                <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
                    {TRUST_ITEMS.map((item, index) => (
                        <motion.div
                            key={item.label}
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ delay: index * 0.1 }}
                            className="flex flex-col items-center text-center space-y-2"
                        >
                            <div className="w-12 h-12 bg-slate-800 rounded-full flex items-center justify-center text-primary mb-2">
                                <item.icon className="w-6 h-6" />
                            </div>
                            <div className="text-3xl font-bold text-white tracking-tight">
                                {item.value}
                            </div>
                            <div className="text-sm text-slate-400 uppercase tracking-wider font-medium">
                                {item.label}
                            </div>
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    );
}
