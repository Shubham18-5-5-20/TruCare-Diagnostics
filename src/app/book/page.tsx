"use client";

import React, { Suspense } from "react";
import { BookingForm } from "@/components/booking/BookingForm";

export default function BookingPage() {
    return (
        <div className="min-h-screen bg-slate-50 pt-20 pb-20">
            <div className="container mx-auto px-4">
                <div className="max-w-xl mx-auto text-center mb-12">
                    <h1 className="text-3xl md:text-4xl font-bold text-slate-900 mb-4">Book Your Appointment</h1>
                    <p className="text-slate-600">
                        Schedule your test in less than 2 minutes. We'll send you a confirmation immediately.
                    </p>
                </div>

                <Suspense fallback={<div className="text-center p-10">Loading...</div>}>
                    <BookingForm />
                </Suspense>
            </div>
        </div>
    );
}
