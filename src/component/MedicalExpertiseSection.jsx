import React from "react";
import { Pill, Syringe, Activity, Stethoscope, Baby } from "lucide-react";
import Rectangle from "../assets/Rectangle.png"

import s1 from "../assets/Services/s1.jpg"
import s2 from "../assets/Services/s2.jpg"
import s3 from "../assets/Services/s3.jpg"
import s4 from "../assets/Services/s4.jpg"
import s5 from "../assets/Services/s5.jpg"
import s6 from "../assets/Services/s6.jpg"
import s7 from "../assets/Services/s7.jpg"
import s8 from "../assets/Services/s8.webp"
import s9 from "../assets/Services/s9.webp"
/**
 * MedicalExpertiseSection
 * - Title: "Areas of Medical expertise" with teal oval around "Medical"
 * - Five feature cards with teal icons and captions
 * - Responsive and minimal, matching the provided design
 */
export default function MedicalExpertiseSection() {
    const items = [
        { icon: s5, title: "Frozen\nShoulder" },
        { icon: s3, title: "Sciatica" },
        { icon: s6, title: "Low\nBack pain" },
        { icon: s8, title: "Ligament\nInjury" },
        { icon: s2, title: "Arthritis " },
        { icon: s1, title: "Cerebral\nPalsy" },
        { icon: s4, title: "Neuralgia" },
        { icon: s7, title: "paralysis " },
        { icon: s9, title: "Spondylitis " },
    ];

    return (
        <section className="w-full bg-white py-10 sm:py-14">
            <div className="mx-auto px-4 sm:px-6">
                {/* Heading */}
                <h1 className="font-ceturygothic flex items-center justify-center tracking-tighter mb-4 gap-x-2 text-3xl leading-tight text-gray-900 sm:text-4xl md:text-5xl xl:text-[56px]">
                    <span>Area of</span>
                    <span
                        className="px-10 py-10 relative inline-flex items-center bg-no-repeat bg-center bg-contain"
                        style={{ backgroundImage: `url(${Rectangle})` }}
                    >
                        <span className="relative instrument-serif-regular italic text-[#008173]">
                            Medical,
                        </span>
                    </span>
                    <span className="ml-1">expertise</span>
                </h1>

                {/* Cards */}
                <div className="mx-auto grid max-w-5xl grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-5">
                    {items.map(({ icon, title }) => (
                        <div
                            key={title}
                            className="flex flex-col items-center justify-center gap-3 rounded-2xl border border-gray-200 bg-white px-6 py-8 text-center shadow-[0_1px_0_rgba(0,0,0,0.04)] transition hover:shadow-md"
                        >
                            <img  className="h-20 w-20" src={icon} alt=""/>
                            <div className="whitespace-pre-line text-[16px] text-[#004039] font-ceturygothic">{title}</div>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
}