import React from "react";
import { MessageCircle } from "lucide-react";
import Navbar from "./Navbar";
import doctorImg from "../assets/doc.png"
import Rectangle from "../assets/Rectangle.png"


export default function MedHero() {
    return (
        <section className="relative w-full min-h-screen flex flex-col justify-between bg-white">

            <div className="mx-auto grid max-w-7xl grid-cols-1 items-center gap-8 px-4 py-10 sm:px-6 lg:grid-cols-2 lg:py-12">
                <div className="order-2">
                    <h1 className="font-ceturygothic w-[844px] tracking-tighter mb-4 flex flex-wrap items-baseline gap-x-2 text-3xl leading-tight text-gray-900 sm:text-4xl md:text-5xl xl:text-[76px]">
                        <span>Your</span>
                        <span
                            className="px-10 py-10 relative inline-flex items-center bg-no-repeat bg-center bg-contain"
                            style={{ backgroundImage: `url(${Rectangle})` }}
                        >
                            <span className="relative instrument-serif-regular italic text-[#008173]">
                                Health,
                            </span>
                        </span>
                        <span className="ml-1">Our Priority</span>
                    </h1>
                    <p className="max-w-xl font-ceturygothic text-[12px] leading-5 text-gray-600 sm:text-sm">
                        At my clinic, I believe that every patient deserves time, attention,
                        and empathy. My goal is to provide comprehensive healthcare that
                        focuses not only on curing illness but also on promoting long-term
                        wellness. Whether you’re visiting for a routine checkup, a chronic
                        condition, or preventive care, I strive to ensure you feel heard,
                        supported, and confident about your health journey.
                    </p>
                </div>

                <div className="relative order-1 lg:order-2">
                    {/* blob background */}
                    <svg
                        className="absolute right-4 top-4 -z-10 hidden h-64 w-64 text-[#0A6AA1] sm:block md:h-72 md:w-72 lg:-right-6 lg:top-6"
                        viewBox="0 0 200 200"
                        xmlns="http://www.w3.org/2000/svg"
                        aria-hidden
                    >
                        <path
                            fill="currentColor"
                            d="M42.8,-61.3C55.7,-54.4,66.2,-44.1,73.6,-31.7C81,-19.3,85.4,-4.8,81.5,7.9C77.6,20.6,65.4,31.4,53.6,43.3C41.9,55.1,30.5,68,17,73.8C3.4,79.7,-12.3,78.5,-24.4,71.3C-36.5,64,-45,50.6,-55.6,39.1C-66.2,27.6,-78.9,18,-81.2,6.1C-83.4,-5.8,-75.1,-19.9,-65.2,-31.5C-55.2,-43.1,-43.5,-52.2,-31.1,-60.1C-18.7,-67.9,-9.4,-74.4,2.2,-77.8C13.8,-81.2,27.6,-81.6,42.8,-61.3Z"
                            transform="translate(100 100)"
                        />
                    </svg>
                </div>
            </div>

            {/* Bottom stats bar */}
            <div className="w-full bg-[#008173] flex max-h-[166px]">
                <div className="mx-auto grid max-w-7xl grid-cols-3 gap-6 px-4 py-8 text-center text-white sm:px-6">
                    <Stat number="24/7" label="Support" />
                    <Stat number="10+" label="Years of\nexperience" />
                    <Stat number="1000+" label="Happy\ncustomers" />
                </div>
                <div className="relative mx-auto w-[260px] sm:w-[320px] md:w-[360px] lg:w-[728px] bottom-[678px]">
                    <img
                        src={doctorImg}
                        alt="Doctor portrait"
                        className="h-auto w-full rounded-md object-cover"
                    />
                </div>
            </div>
        </section>
    );
}

function Stat({ number, label }) {
    return (
        <div className="flex flex-col items-center justify-center">
            <div className="text-2xl font-bold sm:text-3xl">{number}</div>
            <div className="mt-1 whitespace-pre-line text-xs opacity-90">{label}</div>
        </div>
    );
}

