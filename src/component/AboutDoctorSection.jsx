import React from "react";
import { Instagram, Facebook, Twitter } from "lucide-react";
import Rectangle from "../assets/Rectangle.png"
import About from "../assets/About.png"


export default function AboutDoctorSection() {
    return (
        <section className="w-full bg-white py-10 sm:py-12">
            <div className="mx-auto grid max-w-7xl grid-cols-1 items-start gap-8 px-4 sm:px-6 md:grid-cols-2 lg:gap-14">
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
                    <h1 className="font-ceturygothic w-[844px] tracking-tighter mb-4 flex flex-wrap items-baseline gap-x-2 text-3xl leading-tight text-[#004039] sm:text-4xl md:text-5xl xl:text-[76px]">
                        <span>More then <br />just a <span
                            className="px-10 py-10 relative inline-flex items-center bg-no-repeat bg-center bg-contain"
                            style={{ backgroundImage: `url(${Rectangle})` }}
                        >
                            <span className="relative instrument-serif-regular italic text-[#008173]">
                                Doctor,
                            </span>
                        </span></span>


                    </h1>

                    <p className="mt-4 max-w-[58ch] text-[13px] font-ceturygothic sm:text-[14px] leading-5 text-[#004039] ">
                        Welcome to the practice of Dr. Arnab Ghosh. With over 10 years of experience in
                        <span className="italic"> (Specialization, e.g., pediatric cardiology)</span>, our approach is
                        founded on a commitment to personalized, evidence-based care. We believe that true health is
                        achieved through a partnership between doctor and patient, which is why we take the time to listen,
                        understand your unique health journey, and develop comprehensive treatment plans tailored to your needs.
                        Our mission is to combine cutting-edge medical knowledge with genuine compassion, ensuring every patient
                        receives the highest standard of care in a supportive and welcoming environment.
                    </p>

                    {/* Social icons */}
                    
                </div>
            </div>
        </section>
    );
}
