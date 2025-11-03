import React from "react";
import { Instagram, Facebook, Twitter } from "lucide-react";
import Rectangle from "../assets/Rectangle.png"
import About from "../assets/About.jpg"


export default function AboutDoctorSection() {
    return (
        <section className="w-full bg-white py-10 sm:py-12">
            <div className="mx-auto grid max-w-[1356px] grid-cols-1 items-start gap-8 px-4 sm:px-6 md:grid-cols-2 lg:gap-14">
                {/* Left: Image */}
                <div className="relative">
                    <div className="overflow-hidden rounded-2xl shadow-sm">
                        <img
                            src={About}
                            alt="Care with compassion"
                            className="h-full w-full object-cover"
                        />
                    </div>
                    <div className="mt-6 ml-120 flex items-center gap-5 text-gray-500">
                        <a href="#" aria-label="Instagram" className="transition hover:text-[#008173]"><Instagram className="h-5 w-5" /></a>
                        <a href="#" aria-label="Facebook" className="transition hover:text-[#008173]"><Facebook className="h-5 w-5" /></a>
                        <a href="#" aria-label="Twitter" className="transition hover:text-[#008173]"><Twitter className="h-5 w-5" /></a>
                    </div>
                </div>

                {/* Right: Copy */}
                <div className="pt-2">
                    <h1 className="font-ceturygothic w-[844px] tracking-tighter mb-4 flex flex-wrap items-baseline gap-x-2 text-3xl leading-tight text-[#004039] sm:text-xl md:text-2xl xl:text-[56px]">
                        <span className="max-w-[656px]">Advanced<span
                            className="px-10 py-10 relative inline-flex items-center bg-no-repeat bg-center bg-contain"
                            style={{ backgroundImage: `url(${Rectangle})` }}
                        >
                            <span className="relative instrument-serif-regular italic text-[#008173]">
                                Physiotherapy
                            </span>
                        </span>Meets Personal Care</span>


                    </h1>

                    <p className="mt-4 max-w-[58ch] text-[13px] font-ceturygothic sm:text-[14px] leading-5 text-[#004039] ">
                        Welcome to ADRA Physiotherapist & Rehabilitation Centre. With over 10 years of expertise in advanced physiotherapy and rehabilitation care, our focus is on restoring mobility, relieving pain, and improving overall quality of life.
                        We believe that healing is a collaborative journey. Every patient’s body, lifestyle, and needs are unique - which is why we take time to listen, understand your condition, and design customized treatment plans that support long-term recovery and wellness.At ADRA, our mission is to combine scientific, evidence-based physiotherapy techniques with empathy and compassionate care. Whether you are recovering from an injury, managing chronic pain, or looking to enhance physical performance, we are dedicated to helping you regain strength, confidence, and a healthier, more active life — in a warm, supportive, and professional environment.
                    </p>

                    {/* Social icons */}

                </div>
            </div>
        </section>
    );
}
