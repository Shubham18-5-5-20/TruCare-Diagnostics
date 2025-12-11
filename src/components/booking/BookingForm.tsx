"use client";

import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Calendar, Check, Loader2 } from "lucide-react";
import { Button } from "@/components/ui/Button";
import { SERVICES } from "@/lib/data";
import { useSearchParams } from "next/navigation";
import { cn } from "@/lib/utils";

const STEPS = ["Service", "Slot", "Details", "Confirm"];

export function BookingForm() {
    const searchParams = useSearchParams();
    const initialService = searchParams.get("service") || "";

    const [step, setStep] = useState(1);
    const [formData, setFormData] = useState({
        service: initialService,
        date: "",
        time: "",
        name: "",
        phone: "",
    });
    const [isSubmitting, setIsSubmitting] = useState(false);
    const [isSuccess, setIsSuccess] = useState(false);

    // Mock slots
    const slots = ["09:00 AM", "10:30 AM", "12:00 PM", "02:00 PM", "04:30 PM"];

    const nextStep = () => setStep((s) => Math.min(s + 1, 4));
    const prevStep = () => setStep((s) => Math.max(s - 1, 1));

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        setIsSubmitting(true);
        // Simulate API
        await new Promise((resolve) => setTimeout(resolve, 2000));
        setIsSubmitting(false);
        setIsSuccess(true);
    };

    if (isSuccess) {
        return (
            <div className="text-center py-20">
                <motion.div
                    initial={{ scale: 0 }}
                    animate={{ scale: 1 }}
                    className="w-20 h-20 bg-green-100 text-green-600 rounded-full flex items-center justify-center mx-auto mb-6"
                >
                    <Check className="w-10 h-10" />
                </motion.div>
                <h2 className="text-3xl font-bold text-slate-900 mb-4">Confirmed!</h2>
                <p className="text-slate-600 mb-8 max-w-md mx-auto">
                    Appointment booked for {formData.name} on {formData.date} at {formData.time}.
                    We have sent a confirmation SMS to {formData.phone}.
                </p>
                <Button onClick={() => window.location.reload()}>Book Another</Button>
            </div>
        );
    }

    return (
        <div className="bg-white rounded-2xl shadow-xl border border-slate-100 overflow-hidden max-w-3xl mx-auto">
            {/* Progress Bar */}
            <div className="bg-slate-50 p-4 border-b border-slate-100 flex justify-between items-center px-8">
                {STEPS.map((label, i) => (
                    <div key={label} className="flex items-center gap-2">
                        <div className={cn(
                            "w-8 h-8 rounded-full flex items-center justify-center text-sm font-bold transition-colors",
                            step > i + 1 ? "bg-green-500 text-white" : step === i + 1 ? "bg-primary text-white" : "bg-slate-200 text-slate-500"
                        )}>
                            {step > i + 1 ? <Check className="w-4 h-4" /> : i + 1}
                        </div>
                        <span className={cn(
                            "text-sm font-medium hidden sm:inline-block",
                            step === i + 1 ? "text-primary" : "text-slate-500"
                        )}>{label}</span>
                    </div>
                ))}
            </div>

            <div className="p-8">
                <form onSubmit={handleSubmit}>
                    <AnimatePresence mode="wait">
                        {step === 1 && (
                            <motion.div
                                key="step1"
                                initial={{ opacity: 0, x: 20 }}
                                animate={{ opacity: 1, x: 0 }}
                                exit={{ opacity: 0, x: -20 }}
                                className="space-y-4"
                            >
                                <h3 className="text-xl font-semibold mb-4">Select Service</h3>
                                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                                    {SERVICES.map((s) => (
                                        <div
                                            key={s.id}
                                            onClick={() => setFormData({ ...formData, service: s.id })}
                                            className={cn(
                                                "p-4 rounded-xl border cursor-pointer hover:border-primary transition-all flex items-center gap-3",
                                                formData.service === s.id ? "border-primary bg-primary/5 ring-1 ring-primary" : "border-slate-200"
                                            )}
                                        >
                                            <s.icon className={cn("w-6 h-6", formData.service === s.id ? "text-primary" : "text-slate-400")} />
                                            <span className="font-medium">{s.title}</span>
                                        </div>
                                    ))}
                                </div>
                            </motion.div>
                        )}

                        {step === 2 && (
                            <motion.div
                                key="step2"
                                initial={{ opacity: 0, x: 20 }}
                                animate={{ opacity: 1, x: 0 }}
                                exit={{ opacity: 0, x: -20 }}
                                className="space-y-6"
                            >
                                <div>
                                    <h3 className="text-xl font-semibold mb-4">Select Date</h3>
                                    <input
                                        type="date"
                                        className="w-full p-3 border border-slate-200 rounded-lg focus:ring-2 focus:ring-primary focus:outline-none"
                                        onChange={(e) => setFormData({ ...formData, date: e.target.value })}
                                        required
                                    />
                                </div>
                                <div>
                                    <h3 className="text-xl font-semibold mb-4">Select Time Slot</h3>
                                    <div className="grid grid-cols-3 sm:grid-cols-5 gap-3">
                                        {slots.map((slot) => (
                                            <button
                                                key={slot}
                                                type="button"
                                                onClick={() => setFormData({ ...formData, time: slot })}
                                                className={cn(
                                                    "py-2 px-1 text-sm rounded-lg border transition-all hover:border-primary/50",
                                                    formData.time === slot ? "bg-primary text-white border-primary" : "bg-white text-slate-600 border-slate-200"
                                                )}
                                            >
                                                {slot}
                                            </button>
                                        ))}
                                    </div>
                                </div>
                            </motion.div>
                        )}

                        {step === 3 && (
                            <motion.div
                                key="step3"
                                initial={{ opacity: 0, x: 20 }}
                                animate={{ opacity: 1, x: 0 }}
                                exit={{ opacity: 0, x: -20 }}
                                className="space-y-4"
                            >
                                <h3 className="text-xl font-semibold mb-4">Patient Details</h3>
                                <div className="space-y-4">
                                    <input
                                        type="text"
                                        placeholder="Full Name"
                                        value={formData.name}
                                        onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                                        className="w-full p-3 border border-slate-200 rounded-lg focus:ring-2 focus:ring-primary focus:outline-none"
                                        required
                                    />
                                    <input
                                        type="tel"
                                        placeholder="Phone Number"
                                        value={formData.phone}
                                        onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                                        className="w-full p-3 border border-slate-200 rounded-lg focus:ring-2 focus:ring-primary focus:outline-none"
                                        required
                                    />
                                </div>
                            </motion.div>
                        )}

                        {step === 4 && (
                            <motion.div
                                key="step4"
                                initial={{ opacity: 0, x: 20 }}
                                animate={{ opacity: 1, x: 0 }}
                                exit={{ opacity: 0, x: -20 }}
                                className="space-y-6"
                            >
                                <h3 className="text-xl font-semibold mb-4">Review & Confirm</h3>
                                <div className="bg-slate-50 p-6 rounded-xl space-y-3 text-sm">
                                    <p className="flex justify-between"><span className="text-slate-500">Service:</span> <span className="font-medium">{SERVICES.find(s => s.id === formData.service)?.title}</span></p>
                                    <p className="flex justify-between"><span className="text-slate-500">Date & Time:</span> <span className="font-medium">{formData.date} at {formData.time}</span></p>
                                    <p className="flex justify-between"><span className="text-slate-500">Patient:</span> <span className="font-medium">{formData.name}</span></p>
                                    <p className="flex justify-between"><span className="text-slate-500">Contact:</span> <span className="font-medium">{formData.phone}</span></p>
                                </div>
                            </motion.div>
                        )}
                    </AnimatePresence>

                    <div className="flex justify-between mt-8 pt-6 border-t border-slate-100">
                        {step > 1 ? (
                            <Button type="button" variant="outline" onClick={prevStep} disabled={isSubmitting}>Back</Button>
                        ) : <div />}

                        {step < 4 ? (
                            <Button type="button" onClick={nextStep} disabled={!formData.service && step === 1 || !formData.date && step === 2 || !formData.name && step === 3}>Next</Button>
                        ) : (
                            <Button type="submit" disabled={isSubmitting} className="w-full sm:w-auto min-w-[140px]">
                                {isSubmitting ? <Loader2 className="w-4 h-4 animate-spin mr-2" /> : null}
                                {isSubmitting ? "Booking..." : "Confirm Booking"}
                            </Button>
                        )}
                    </div>
                </form>
            </div>
        </div>
    );
}
