import React from "react";
import Rectangle from "../assets/Rectangle.png"
import g1 from "../assets/g1.jpg"
import g2 from "../assets/g2.jpg"
import g3 from "../assets/g3.jpg"
import g4 from "../assets/g4.jpg"
import g5 from "../assets/g5.jpg"
import g6 from "../assets/g6.jpg"
import g7 from "../assets/g7.jpeg"

export default function PracticeMomentsGallery({ images = [] }) {
    // Expect 7 images. If fewer provided, repeat to fill.
    const base = images.length ? images : sampleImages;
    const pics = Array.from({ length: 7 }, (_, i) => base[i % base.length]);

    return (
        <section className="w-full bg-white py-10 sm:py-12">
            <div className="mx-auto max-w-6xl px-4 sm:px-6">

                <h1 className="font-ceturygothic flex items-center justify-center tracking-tighter mb-4 gap-x-2 text-3xl leading-tight text-gray-900 sm:text-4xl md:text-5xl xl:text-[56px]">

                    <span
                        className="px-10 py-10 relative inline-flex items-center bg-no-repeat bg-center bg-contain"
                        style={{ backgroundImage: `url(${Rectangle})` }}
                    >
                        <span className="relative instrument-serif-regular italic text-[#008173]">
                            Moment,
                        </span>
                    </span>
                    <span className="ml-1">from my practice</span>
                </h1>

                {/* Grid */}
                <div className="grid grid-cols-12 gap-4 sm:gap-5">
                    {/* Row 1: 3 items (each 4 columns) */}
                    {pics.slice(0, 3).map((src, i) => (
                        <Figure key={`top-${i}`} src={src} className="col-span-12 sm:col-span-6 lg:col-span-4" ratio="[--ar:56.25%]" />
                    ))}

                    {/* Row 2: 4 items (each 3 columns) */}
                    {pics.slice(3).map((src, i) => (
                        <Figure key={`bot-${i}`} src={src} className="col-span-12 sm:col-span-6 lg:col-span-3" ratio="[--ar:56.25%]" />
                    ))}
                </div>
            </div>
        </section>
    );
}

function Figure({ src, className = "", ratio = "[--ar:56.25%]" }) {
    // ratio is custom property used for maintaining aspect ratio (16/9 default)
    return (
        <figure className={`${className} relative overflow-hidden rounded-2xl border border-gray-200 bg-white shadow-sm`}>
            <div className={`block w-full`} style={{ paddingTop: `var(--ar, 56.25%)` }} />
            <img
                src={src}
                alt="Gallery"
                className="absolute inset-0 h-full w-full object-cover"
            />
        </figure>
    );
}

const sampleImages = [
    g1,
    g2,
    g3,
    g4,
    g5,
    g6,
    g7,
];