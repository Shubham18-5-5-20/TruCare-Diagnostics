"use client";

import React from "react";
import { motion } from "framer-motion";
import { ArrowRight, LucideIcon } from "lucide-react";
import { Link } from "lucide-react"; // Import Link icon or standard Next Link? Using Link component.
// Wait, I need Next Link for navigation.
import NextLink from "next/link";
import { cn } from "@/lib/utils";

interface ServiceCardProps {
    id: string;
    title: string;
    description: string;
    price: string;
    turnaround: string;
    icon: LucideIcon;
    index: number;
}

export function ServiceCard({
    id,
    title,
    description,
    price,
    turnaround,
    icon: Icon,
    index,
}: ServiceCardProps) {
    return (
        <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: index * 0.1 }}
            whileHover={{ y: -5 }}
            className="group relative bg-white rounded-2xl p-6 shadow-sm border border-slate-100 hover:shadow-xl transition-all duration-300 overflow-hidden"
        >
            {/* Decorative background blob */}
            <div className="absolute -top-10 -right-10 w-32 h-32 bg-primary/5 rounded-full blur-2xl group-hover:bg-primary/10 transition-colors" />

            <div className="relative z-10 flex flex-col h-full">
                <div className="w-12 h-12 bg-primary/10 text-primary rounded-xl flex items-center justify-center mb-4 group-hover:bg-primary group-hover:text-white transition-colors duration-300">
                    <Icon className="w-6 h-6" />
                </div>

                <h3 className="text-xl font-bold text-slate-800 mb-2 group-hover:text-primary transition-colors">
                    {title}
                </h3>

                <p className="text-slate-500 text-sm mb-4 flex-grow">
                    {description}
                </p>

                <div className="flex items-center gap-4 text-xs font-medium text-slate-400 mb-4 border-t border-slate-50 pt-3">
                    <span className="bg-slate-50 text-slate-600 px-2 py-1 rounded">
                        {price}
                    </span>
                    <span className="bg-green-50 text-green-700 px-2 py-1 rounded">
                        {turnaround}
                    </span>
                </div>

                <NextLink
                    href={`/services#${id}`}
                    className="inline-flex items-center text-primary font-semibold text-sm hover:gap-2 transition-all"
                >
                    Learn more <ArrowRight className="w-4 h-4 ml-1" />
                </NextLink>
            </div>
        </motion.div>
    );
}
