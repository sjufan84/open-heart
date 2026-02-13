import Link from "next/link";
import { Navigation } from "@/components/public/Navigation";
import { Opening } from "@/components/public/Opening";
import { Footer } from "@/components/public/Footer";
import { ScrollReveal } from "@/components/public/ScrollReveal";

export default function HomePage() {
    return (
        <div className="min-h-screen flex flex-col">
            <Navigation />
            <main className="flex-1">
                {/* 1. The Opening — a single quiet line */}
                <Opening />

                {/* 2. The Unfolding — personal welcome */}
                <section className="pb-24 px-6">
                    <div className="max-w-xl mx-auto">
                        <ScrollReveal>
                            <p className="text-lg text-muted-foreground leading-[1.9] text-center">
                                We started this place because we know what it
                                feels like to search&mdash;for meaning, for
                                belonging, for something true in a noisy world.
                                Open Heart isn&rsquo;t a program or a platform.
                                It&rsquo;s a table with empty chairs.
                                You&rsquo;re welcome at it.
                            </p>
                        </ScrollReveal>

                        {/* Breathing room + divider */}
                        <ScrollReveal delay={200}>
                            <div className="flex items-center justify-center gap-3 my-16">
                                <div className="h-px w-10 bg-border/50" />
                                <div className="w-1.5 h-1.5 rotate-45 bg-primary/30" />
                                <div className="h-px w-10 bg-border/50" />
                            </div>
                        </ScrollReveal>

                        {/* What you'll find here */}
                        <ScrollReveal delay={100}>
                            <div className="text-center mb-14">
                                <span className="text-[10px] tracking-[0.4em] uppercase text-muted-foreground/60">
                                    What you&rsquo;ll find here
                                </span>
                            </div>
                        </ScrollReveal>

                        <div className="space-y-12">
                            {[
                                {
                                    title: "Stories & Reflections",
                                    description:
                                        "Essays and meditations from people walking the path alongside you.",
                                    href: "/blog",
                                },
                                {
                                    title: "Conversations",
                                    description:
                                        "Video talks between seekers and teachers. Honest questions, no easy answers.",
                                    href: "/videos",
                                },
                                {
                                    title: "Gatherings",
                                    description:
                                        "Live events where strangers become fellow travelers.",
                                    href: "/events",
                                },
                            ].map((item, i) => (
                                <ScrollReveal key={item.title} delay={i * 120}>
                                    <Link
                                        href={item.href}
                                        className="group block text-center"
                                    >
                                        <h3 className="font-display text-xl font-normal text-foreground mb-2 group-hover:text-primary transition-colors duration-500">
                                            {item.title}
                                        </h3>
                                        <p className="text-sm text-muted-foreground leading-relaxed max-w-sm mx-auto">
                                            {item.description}
                                        </p>
                                    </Link>
                                </ScrollReveal>
                            ))}
                        </div>
                    </div>
                </section>

                {/* 3. Something Alive — recent content */}
                <section className="py-20 px-6">
                    <div className="max-w-xl mx-auto">
                        <ScrollReveal>
                            <div className="flex items-center justify-center gap-3 mb-14">
                                <div className="h-px w-10 bg-border/50" />
                                <div className="w-1.5 h-1.5 rotate-45 bg-primary/30" />
                                <div className="h-px w-10 bg-border/50" />
                            </div>

                            <div className="text-center mb-12">
                                <span className="text-[10px] tracking-[0.4em] uppercase text-muted-foreground/60">
                                    Recently shared
                                </span>
                            </div>
                        </ScrollReveal>

                        {/* Placeholder until content system is live */}
                        <ScrollReveal delay={150}>
                            <p className="text-center text-muted-foreground/50 italic text-base leading-relaxed">
                                Stories are coming. We&rsquo;re gathering them
                                now.
                            </p>
                        </ScrollReveal>
                    </div>
                </section>

                {/* 4. The Close */}
                <section className="py-24 px-6">
                    <ScrollReveal>
                        <div className="max-w-xl mx-auto text-center">
                            <p className="font-display text-2xl sm:text-3xl font-normal italic text-foreground/70 leading-snug">
                                Whatever you&rsquo;re carrying, you can set it
                                down here.
                            </p>

                            <div className="mt-12 flex items-center justify-center gap-3">
                                <div className="h-px w-8 bg-border/40" />
                                <svg
                                    className="w-3 h-3 text-primary/20"
                                    viewBox="0 0 20 20"
                                    fill="currentColor"
                                >
                                    <path d="M10 2.5c-1 1.5-5 5.5-5 9a5 5 0 0 0 10 0c0-3.5-4-7.5-5-9z" />
                                </svg>
                                <div className="h-px w-8 bg-border/40" />
                            </div>

                            <p className="mt-8 text-sm text-muted-foreground/60 tracking-wide">
                                Dave, Brian &amp; Pat
                            </p>
                        </div>
                    </ScrollReveal>
                </section>
            </main>
            <Footer />
        </div>
    );
}
