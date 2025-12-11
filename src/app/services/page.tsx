"use client";

import React from "react";
import Link from "next/link";
import { ArrowRight, CheckCircle2 } from "lucide-react";
import { Button } from "@/components/ui/Button";
import { SERVICES } from "@/lib/data";

export default function ServicesPage() {
    return (
        <div className="min-h-screen bg-slate-50 pt-20 pb-20">
            {/* Header */}
            <div className="bg-white border-b border-slate-100 py-12 mb-12">
                <div className="container mx-auto px-4 text-center">
                    <h1 className="text-4xl font-bold text-slate-900 mb-4">Our Services</h1>
                    <p className="text-slate-600 max-w-2xl mx-auto">
                        Comprehensive diagnostic solutions tailored to your needs.
                        From routine blood tests to advanced imaging, we cover it all.
                    </p>
                </div>
            </div>

            <div className="container mx-auto px-4">
                <div className="grid gap-8">
                    {SERVICES.map((service, index) => (
                        <div
                            key={service.id}
                            id={service.id}
                            className="bg-white rounded-2xl shadow-sm border border-slate-100 p-8 flex flex-col md:flex-row gap-8 items-start md:items-center transition-all hover:shadow-md"
                        >
                            <div className="flex-shrink-0 w-16 h-16 bg-primary/10 rounded-xl flex items-center justify-center text-primary">
                                <service.icon className="w-8 h-8" />
                            </div>

                            <div className="flex-grow">
                                <h2 className="text-2xl font-bold text-slate-900 mb-2">{service.title}</h2>
                                <p className="text-slate-600 mb-4">{service.description}</p>

                                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                                    {service.details.map((detail) => (
                                        <div key={detail} className="flex items-center gap-2 text-sm text-slate-500">
                                            <CheckCircle2 className="w-4 h-4 text-green-500" />
                                            {detail}
                                        </div>
                                    ))}
                                </div>
                            </div>

                            <div className="flex flex-col items-center md:items-end gap-2 min-w-[150px] border-t md:border-t-0 md:border-l border-slate-100 pt-4 md:pt-0 md:pl-8 mt-4 md:mt-0 w-full md:w-auto">
                                <div className="text-lg font-bold text-slate-900 text-center md:text-right">
                                    {service.price}
                                </div>
                                <div className="text-xs text-green-600 bg-green-50 px-2 py-1 rounded-full whitespace-nowrap">
                                    {service.turnaround}
                                </div>
                                <Link href={`/book?service=${service.id}`} className="w-full mt-2">
                                    <Button className="w-full">
                                        Book Now <ArrowRight className="ml-2 w-4 h-4" />
                                    </Button>
                                </Link>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </div>
    );
}
