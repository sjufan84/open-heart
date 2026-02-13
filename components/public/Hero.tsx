"use client";

import Link from "next/link";
import { useEffect, useState } from "react";

export function Hero() {
    const [visible, setVisible] = useState(false);

    useEffect(() => {
        const timer = setTimeout(() => setVisible(true), 400);
        return () => clearTimeout(timer);
    }, []);

    return (
        <section className="relative min-h-screen flex items-center justify-center overflow-hidden bg-[oklch(0.10_0.015_30)]">
            {/* Deep warm vignette */}
            <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,_oklch(0.13_0.02_32)_0%,_oklch(0.07_0.015_25)_70%)]" />

            {/* Warm hearth glow from below — ember red */}
            <div className="absolute bottom-[-10%] left-1/2 -translate-x-1/2 w-[900px] h-[600px] bg-[radial-gradient(ellipse_at_center,_oklch(0.62_0.16_32/0.22)_0%,_oklch(0.52_0.18_28/0.11)_35%,_transparent_70%)] animate-hearth-glow" />

            {/* Secondary inner glow — rosier core */}
            <div className="absolute bottom-[-5%] left-1/2 -translate-x-1/2 w-[500px] h-[400px] bg-[radial-gradient(ellipse_at_center,_oklch(0.72_0.14_35/0.14)_0%,_transparent_60%)] animate-hearth-glow-slow" />

            {/* Floating embers */}
            {[...Array(6)].map((_, i) => (
                <div
                    key={i}
                    className="absolute w-[3px] h-[3px] rounded-full bg-[oklch(0.82_0.16_33)] animate-ember-drift"
                    style={{
                        left: `${25 + i * 10}%`,
                        bottom: "15%",
                        animationDelay: `${i * 1.8}s`,
                        animationDuration: `${7 + i * 1.5}s`,
                    }}
                />
            ))}

            {/* Noise grain overlay */}
            <div className="absolute inset-0 opacity-[0.035] mix-blend-overlay pointer-events-none bg-noise" />

            {/* Content */}
            <div
                className={`relative z-10 max-w-3xl mx-auto px-6 text-center transition-all duration-[2500ms] ease-out ${
                    visible
                        ? "opacity-100 translate-y-0"
                        : "opacity-0 translate-y-10"
                }`}
            >
                {/* Ornamental flourish */}
                <div className="flex items-center justify-center gap-4 mb-14">
                    <div className="h-px w-20 bg-gradient-to-r from-transparent to-[oklch(0.70_0.14_33/0.50)]" />
                    <div className="w-[7px] h-[7px] rotate-45 border border-[oklch(0.70_0.14_33/0.60)]" />
                    <div className="h-px w-20 bg-gradient-to-l from-transparent to-[oklch(0.70_0.14_33/0.50)]" />
                </div>

                {/* Main heading */}
                <h1 className="font-display text-4xl sm:text-5xl md:text-6xl lg:text-[5.25rem] font-normal text-[oklch(0.95_0.008_35)] leading-[1.12] tracking-[-0.01em] mb-10">
                    Come In From
                    <br />
                    <em className="text-[oklch(0.80_0.14_30)] not-italic font-display italic">
                        The Cold
                    </em>
                    <br />
                    For Awhile
                </h1>

                {/* Flame divider */}
                <div className="flex items-center justify-center gap-3 mb-10">
                    <div className="h-px w-14 bg-[oklch(0.65_0.14_32/0.40)]" />
                    <svg
                        className="w-[18px] h-[18px] text-[oklch(0.72_0.15_32/0.65)]"
                        viewBox="0 0 20 20"
                        fill="currentColor"
                    >
                        <path d="M10 2.5c-1 1.5-5 5.5-5 9a5 5 0 0 0 10 0c0-3.5-4-7.5-5-9z" />
                    </svg>
                    <div className="h-px w-14 bg-[oklch(0.65_0.14_32/0.40)]" />
                </div>

                {/* Subtitle */}
                <p className="text-base sm:text-lg text-[oklch(0.75_0.025_35)] max-w-lg mx-auto leading-relaxed font-light tracking-wide">
                    The Open Heart Institute is a sanctuary for all seekers
                    &mdash; a place to find hope, wisdom, and respite from the
                    journey.
                </p>
            </div>
        </section>
    );
}
