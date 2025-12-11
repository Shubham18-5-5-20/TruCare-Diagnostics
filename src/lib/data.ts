
import { Pill, Activity, Stethoscope, Baby, Microscope, Clock } from "lucide-react";

export const COMPANY_INFO = {
    name: "TruCare Diagnostics",
    phone: "06284 659 505",
    address: "S.C.O 64, Sector 32-C, near Union Bank Of India, Chandigarh 160030",
    hours: "6:30 AM - 8:00 PM (Daily)",
    email: "contact@trucarediagnostics.com",
    rating: 4.7,
    reviewCount: 163,
    mapLink: "https://goo.gl/maps/PQ4G+V5", // Pseudo link
};

export const SERVICES = [
    {
        id: "ultrasound",
        title: "Ultrasound Scans",
        price: "₹800 onwards",
        turnaround: "Immediate Report",
        description: "High-resolution imaging for pregnancy, abdomen, and more.",
        icon: Baby, // Lucide icon
        details: ["3D/4D Color Doppler", "Level 2 Anomaly Scan", "Abdominal Scan", "TVS"]
    },
    {
        id: "pathology",
        title: "Pathology Lab",
        price: "Varies",
        turnaround: "6-24 Hours",
        description: "NABL accredited automated lab for accurate blood tests.",
        icon: Microscope,
        details: ["Complete Blood Count", "Thyroid Profile", "Liver Function Test", "Lipid Profile"]
    },
    {
        id: "ecg",
        title: "Digital ECG",
        price: "₹300",
        turnaround: "Immediate",
        description: "Quick and accurate heart rhythm analysis.",
        icon: Activity,
        details: ["12-Lead ECG", "Computerized Report", "Cardiologist Review"]
    },
    {
        id: "full-body",
        title: "Health Packages",
        price: "₹999 onwards",
        turnaround: "Next Day",
        description: "Comprehensive preventive health checkups.",
        icon: Stethoscope,
        details: ["Basic Health Check", "Women's Wellness", "Senior Citizen Care"]
    }
];

export const REVIEWS = [
    {
        id: 1,
        name: "Aman Sharma",
        rating: 5,
        text: "Very professional staff. Got my ultrasound report immediately. The doctor was very patient in explaining the details.",
        service: "Ultrasound"
    },
    {
        id: 2,
        name: "Priya Goyal",
        rating: 5,
        text: "Cleanest lab I have visited in Chandigarh. They used fresh needles and the nurse was very gentle.",
        service: "Blood Test"
    },
    {
        id: 3,
        name: "Gurpreet Singh",
        rating: 4,
        text: "Good service but parking can be tricky in Sector 32. Reports were emailed on time.",
        service: "General"
    }
];

export const STAFF = [
    {
        id: 1,
        name: "Dr. R.K. Mehta",
        role: "Senior Radiologist",
        qualification: "MD (Radiology)",
        experience: "15+ Years"
    },
    {
        id: 2,
        name: "Dr. Simran Kaur",
        role: "Pathologist",
        qualification: "MD (Pathology)",
        experience: "10+ Years"
    }
];
