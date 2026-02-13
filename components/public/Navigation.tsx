"use client";

import Link from "next/link";
import { useTheme } from "next-themes";
import { SignInButton, SignUpButton, UserButton, useUser } from "@clerk/nextjs";
import { Button } from "@/components/ui/button";
import { ModeToggle } from "@/components/ModeToggle";
import { Heart, Menu, X } from "lucide-react";
import { useState, useEffect } from "react";
import { cn } from "@/lib/utils";
import Image from "next/image";

const navLinks = [
    { href: "/", label: "Home" },
    { href: "/blog", label: "Blog" },
    { href: "/videos", label: "Videos" },
    { href: "/events", label: "Events" },
];

export function Navigation() {
    const { isSignedIn, user } = useUser();
    const { theme } = useTheme();
    const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
    const [scrolled, setScrolled] = useState(false);

    // Handle scroll effect
    useEffect(() => {
        const handleScroll = () => {
            setScrolled(window.scrollY > 20);
        };
        window.addEventListener("scroll", handleScroll);
        return () => window.removeEventListener("scroll", handleScroll);
    }, []);

    return (
        <header
            className={cn(
                "fixed top-0 left-0 right-0 z-50 transition-all duration-500",
                scrolled
                    ? "bg-background/80 backdrop-blur-lg border-b border-border/50 shadow-sm"
                    : "bg-transparent"
            )}
        >
            <nav className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="flex items-center justify-between h-16 md:h-20">
                    {/* Logo */}
                    <Link
                        href="/"
                        className="flex items-center gap-3 group"
                    >
                        <div className="relative">
                            <Image src="/openHeartLogo.png" alt="The Open Heart Institute" width={100} height={100} />
                        </div>
                    </Link>

                    {/* Desktop Navigation */}
                    <div className="hidden md:flex items-center gap-1">
                        {navLinks.map((link) => (
                            <Link
                                key={link.href}
                                href={link.href}
                                className="px-4 py-2 text-sm font-medium text-muted-foreground hover:text-foreground transition-colors relative group"
                            >
                                {link.label}
                                <span className="absolute bottom-0 left-1/2 -translate-x-1/2 w-0 h-0.5 bg-primary group-hover:w-3/4 transition-all duration-300" />
                            </Link>
                        ))}
                    </div>

                    {/* Right Side Actions */}
                    <div className="flex items-center gap-2 md:gap-4">
                        <ModeToggle />

                        {/* Desktop Auth */}
                        <div className="hidden md:flex items-center gap-2">
                            {isSignedIn ? (
                                <>
                                    {/* Show studio link for admins/editors */}
                                    <Link href="/studio">
                                        <Button
                                            variant="ghost"
                                            size="sm"
                                            className="text-muted-foreground hover:text-foreground"
                                        >
                                            Studio
                                        </Button>
                                    </Link>
                                    <UserButton
                                        appearance={{
                                            elements: {
                                                avatarBox: "w-9 h-9 ring-2 ring-primary/20 ring-offset-2 ring-offset-background",
                                            },
                                        }}
                                    />
                                </>
                            ) : (
                                <>
                                    <SignInButton mode="modal">
                                        <Button
                                            variant="ghost"
                                            size="sm"
                                            className="text-muted-foreground hover:text-foreground"
                                        >
                                            Sign In
                                        </Button>
                                    </SignInButton>
                                    <SignUpButton mode="modal">
                                        <Button
                                            size="sm"
                                            className="bg-primary hover:bg-primary/90 text-primary-foreground shadow-lg shadow-primary/20"
                                        >
                                            Join Us
                                        </Button>
                                    </SignUpButton>
                                </>
                            )}
                        </div>

                        {/* Mobile Menu Button */}
                        <button
                            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
                            className="md:hidden p-2 text-muted-foreground hover:text-foreground transition-colors"
                            aria-label="Toggle menu"
                        >
                            {mobileMenuOpen ? (
                                <X className="w-5 h-5" />
                            ) : (
                                <Menu className="w-5 h-5" />
                            )}
                        </button>
                    </div>
                </div>

                {/* Mobile Menu */}
                <div
                    className={cn(
                        "md:hidden overflow-hidden transition-all duration-300 ease-out",
                        mobileMenuOpen ? "max-h-96 opacity-100" : "max-h-0 opacity-0"
                    )}
                >
                    <div className="py-4 space-y-1 border-t border-border/50">
                        {navLinks.map((link) => (
                            <Link
                                key={link.href}
                                href={link.href}
                                onClick={() => setMobileMenuOpen(false)}
                                className="block px-4 py-3 text-sm font-medium text-muted-foreground hover:text-foreground hover:bg-muted/50 rounded-lg transition-colors"
                            >
                                {link.label}
                            </Link>
                        ))}

                        {/* Mobile Auth */}
                        <div className="pt-4 border-t border-border/50 px-4">
                            {isSignedIn ? (
                                <div className="flex items-center justify-between">
                                    <div className="flex items-center gap-3">
                                        <UserButton />
                                        <span className="text-sm font-medium">
                                            {user.fullName || user.emailAddresses[0]?.emailAddress}
                                        </span>
                                    </div>
                                    <Link href="/studio" onClick={() => setMobileMenuOpen(false)}>
                                        <Button variant="outline" size="sm">
                                            Studio
                                        </Button>
                                    </Link>
                                </div>
                            ) : (
                                <div className="flex gap-2">
                                    <SignInButton mode="modal">
                                        <Button variant="outline" className="flex-1">
                                            Sign In
                                        </Button>
                                    </SignInButton>
                                    <SignUpButton mode="modal">
                                        <Button className="flex-1 bg-primary hover:bg-primary/90">
                                            Join Us
                                        </Button>
                                    </SignUpButton>
                                </div>
                            )}
                        </div>
                    </div>
                </div>
            </nav>
        </header>
    );
}