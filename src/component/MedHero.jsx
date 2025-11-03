import React from "react";
import { MessageCircle } from "lucide-react";
import Navbar from "./Navbar";
import { LogIn, Menu, X } from "lucide-react";
import doctorImg from "../assets/Hero.png";
import Rectangle from "../assets/Rectangle.png";

export default function MedHero() {
    return (
        <section className="relative w-full min-h-screen bg-white">
            {/* Optional: top nav */}
            {/* <Navbar /> */}

            <div className="mx-auto max-w-screen-xl px-4 sm:px-6 lg:px-8 py-10 lg:py-16">
                <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-2">
                    {/* Text */}
                    <div className="order-2 lg:order-1 space-y-10">
                        <h1 className="text-balance mb-4 font-ceturygothic tracking-tight text-3xl sm:text-4xl md:text-5xl xl:text-6xl 2xl:text-7xl leading-tight text-gray-900">
                            <span className="max-w-[656px]">Your<span
                                className="px-10 py-10 relative inline-flex items-center bg-no-repeat bg-center bg-contain"
                                style={{ backgroundImage: `url(${Rectangle})` }}
                            >
                                <span className="relative instrument-serif-regular italic text-[#008173]">
                                    Health...
                                </span>
                            </span>Our Priority</span>
                        </h1>

                        <p className=" font-ceturygothic text-sm sm:text-base text-[#004039] italic">
                            At my clinic, every patient receives time, attention, and empathy. We provide comprehensive, preventive, and wellness-focused care, ensuring you feel heard, supported, and confident throughout your health journey.
                        </p>
                        <a
                            href="#login"
                            className="hidden sm:inline-flex items-center gap-2 rounded-md bg-teal-700 px-4 py-2 text-[16px] font-medium text-white shadow-sm transition hover:opacity-95 focus:outline-none focus:ring-2 focus:ring-teal-600/40"
                        >
                            Log in
                            <LogIn className="h-5 w-5" />
                        </a>
                    </div>

                    {/* Image */}
                    <div className="order-1 lg:order-2">
                        <div className="aspect-[4/3] sm:aspect-[16/10] lg:aspect-[4/4] overflow-hidden">
                            <img
                                src={doctorImg}
                                alt="Doctor portrait"
                                className="h-full w-full object-cover"
                                loading="lazy"
                            />
                        </div>
                    </div>
                </div>
            </div>

            {/* Stats */}
            <div className="font-ceturygothic w-full bg-[#008173]">
                <div className="mx-auto  px-4 sm:px-6 lg:px-8">
                    <div className="grid grid-cols-2 sm:grid-cols-3 divide-y sm:divide-y-0 sm:divide-x divide-white/20 text-white">
                        <Stat number="24/7" label="Support" />
                        <Stat number="10+" label={"Years of\nexperience"} />
                        <Stat className="col-span-2 sm:col-span-1" number="1000+" label={"Happy\ncustomers"} />
                    </div>
                </div>
            </div>
        </section>
    );
}

function Stat({ number, label, className = "" }) {
    return (
        <div className={`flex items-center justify-center py-6 ${className}`}>
            <div className="text-center">
                <div className="text-xl sm:text-2xl font-extrabold">{number}</div>
                <div className="mt-1 whitespace-pre-line text-[11px] sm:text-xs opacity-90">
                    {label}
                </div>
            </div>
        </div>
    );
}
