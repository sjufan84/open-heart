"use client";

import Link from "next/link";
import { Heart } from "lucide-react";

const footerLinks = {
    content: [
        { href: "/blog", label: "Blog" },
        { href: "/videos", label: "Videos" },
        { href: "/events", label: "Events" },
    ],
    about: [
        { href: "/about", label: "About Us" },
        { href: "/contact", label: "Contact" },
    ],
    legal: [
        { href: "/privacy", label: "Privacy Policy" },
        { href: "/terms", label: "Terms of Service" },
    ],
};

export function Footer() {
    return (
        <footer className="bg-card border-t border-border">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 md:py-16">
                <div className="grid grid-cols-1 md:grid-cols-4 gap-8 md:gap-12">
                    {/* Brand Column */}
                    <div className="md:col-span-1">
                        <Link href="/" className="flex items-center gap-3 group mb-4">
                            <div className="relative">
                                <div className="absolute inset-0 bg-primary/20 blur-xl rounded-full scale-150" />
                                <Heart
                                    className="relative w-6 h-6 text-primary"
                                    strokeWidth={1.5}
                                />
                            </div>
                            <div className="flex flex-col">
                                <span className="font-display text-lg font-semibold tracking-tight text-foreground leading-none">
                                    The Open Heart
                                </span>
                                <span className="text-[10px] text-muted-foreground tracking-[0.2em] uppercase">
                                    Institute
                                </span>
                            </div>
                        </Link>
                        <p className="text-sm text-muted-foreground leading-relaxed max-w-xs">
                            A sanctuary for all seekers. Find hope, wisdom, and community
                            in a world that often feels dark.
                        </p>
                    </div>

                    {/* Content Links */}
                    <div>
                        <h3 className="font-display text-sm font-semibold text-foreground mb-4">
                            Content
                        </h3>
                        <ul className="space-y-3">
                            {footerLinks.content.map((link) => (
                                <li key={link.href}>
                                    <Link
                                        href={link.href}
                                        className="text-sm text-muted-foreground hover:text-foreground transition-colors"
                                    >
                                        {link.label}
                                    </Link>
                                </li>
                            ))}
                        </ul>
                    </div>

                    {/* About Links */}
                    <div>
                        <h3 className="font-display text-sm font-semibold text-foreground mb-4">
                            About
                        </h3>
                        <ul className="space-y-3">
                            {footerLinks.about.map((link) => (
                                <li key={link.href}>
                                    <Link
                                        href={link.href}
                                        className="text-sm text-muted-foreground hover:text-foreground transition-colors"
                                    >
                                        {link.label}
                                    </Link>
                                </li>
                            ))}
                        </ul>
                    </div>

                    {/* Legal Links */}
                    <div>
                        <h3 className="font-display text-sm font-semibold text-foreground mb-4">
                            Legal
                        </h3>
                        <ul className="space-y-3">
                            {footerLinks.legal.map((link) => (
                                <li key={link.href}>
                                    <Link
                                        href={link.href}
                                        className="text-sm text-muted-foreground hover:text-foreground transition-colors"
                                    >
                                        {link.label}
                                    </Link>
                                </li>
                            ))}
                        </ul>
                    </div>
                </div>

                {/* Bottom Bar */}
                <div className="mt-12 pt-8 border-t border-border">
                    <div className="flex flex-col md:flex-row items-center justify-between gap-4">
                        <p className="text-sm text-muted-foreground">
                            © {new Date().getFullYear()} The Open Heart Institute. All rights reserved.
                        </p>
                        <p className="text-sm text-muted-foreground italic">
                            "Come in from the cold."
                        </p>
                    </div>
                </div>
            </div>
        </footer>
    );
}