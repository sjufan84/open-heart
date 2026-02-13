"use client";

import { useEffect, useState } from "react";

export function Opening() {
    const [visible, setVisible] = useState(false);

    useEffect(() => {
        const timer = setTimeout(() => setVisible(true), 400);
        return () => clearTimeout(timer);
    }, []);

    return (
        <section className="min-h-[85vh] flex items-center justify-center px-6">
            <div
                className={`text-center transition-all duration-[2500ms] ease-out ${
                    visible
                        ? "opacity-100 translate-y-0"
                        : "opacity-0 translate-y-6"
                }`}
            >
                {/* The quiet line */}
                <p className="font-display text-3xl sm:text-4xl md:text-5xl font-normal italic text-foreground/85 leading-snug tracking-tight max-w-2xl mx-auto">
                    You don&rsquo;t have to carry it alone.
                </p>

                {/* Flame — a breath of warmth */}
                <div className="mt-10 mb-8 flex justify-center">
                    <svg
                        className="w-4 h-4 text-primary/25"
                        viewBox="0 0 20 20"
                        fill="currentColor"
                    >
                        <path d="M10 2.5c-1 1.5-5 5.5-5 9a5 5 0 0 0 10 0c0-3.5-4-7.5-5-9z" />
                    </svg>
                </div>

                {/* The name */}
                <p className="text-sm text-muted-foreground tracking-[0.2em] uppercase">
                    The Open Heart Institute
                </p>

                {/* Scroll indicator */}
                <div className="mt-20">
                    <div className="w-px h-8 mx-auto bg-gradient-to-b from-border/60 to-transparent animate-scroll-line" />
                </div>
            </div>
        </section>
    );
}
