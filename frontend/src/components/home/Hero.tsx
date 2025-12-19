"use client";

import Link from "next/link";
import { Button } from "@/components/ui/button";
import { motion } from "framer-motion";
import { ArrowRight, Code, Search } from "lucide-react";

export function Hero() {
    return (
        <section className="relative overflow-hidden pt-16 md:pt-24 pb-16">
            {/* Background Gradients */}
            <div className="absolute inset-0 -z-10 bg-[radial-gradient(ellipse_at_top,_var(--tw-gradient-stops))] from-primary/10 via-background to-background" />

            <div className="container px-4 md:px-6 flex flex-col items-center text-center gap-8">

                {/* Badge */}
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.5 }}
                    className="inline-flex items-center rounded-full border px-2.5 py-0.5 text-xs font-semibold transition-colors focus:outline-none focus:ring-2 focus:ring-ring focus:ring-offset-2 border-transparent bg-primary/10 text-primary hover:bg-primary/20"
                >
                    🚀 Launching Your Career Journey
                </motion.div>

                {/* Headline */}
                <motion.h1
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.5, delay: 0.1 }}
                    className="text-4xl md:text-6xl lg:text-7xl font-bold tracking-tighter bg-gradient-to-br from-foreground to-foreground/70 bg-clip-text text-transparent max-w-4xl"
                >
                    Your Gateway to <br className="hidden md:block" />
                    <span className="text-primary">Career Excellence</span>
                </motion.h1>

                {/* Sub-headline */}
                <motion.p
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.5, delay: 0.2 }}
                    className="text-xl text-muted-foreground max-w-[600px] md:text-2xl"
                >
                    The ultimate platform for freshers to find jobs, master skills, and build professional roadmaps.
                </motion.p>

                {/* CTAs */}
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.5, delay: 0.3 }}
                    className="flex flex-col sm:flex-row gap-4 min-w-[200px]"
                >
                    <Link href="/jobs">
                        <Button size="lg" className="w-full sm:w-auto text-base px-8 h-12 gap-2">
                            <Search className="w-4 h-4" />
                            Find Jobs
                        </Button>
                    </Link>
                    <Link href="/learning/dsa">
                        <Button variant="outline" size="lg" className="w-full sm:w-auto text-base px-8 h-12 gap-2">
                            <Code className="w-4 h-4" />
                            Practice Coding
                        </Button>
                    </Link>
                </motion.div>

                {/* Social Proof / Stats */}
                <motion.div
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ duration: 0.8, delay: 0.5 }}
                    className="mt-8 grid grid-cols-2 md:grid-cols-4 gap-4 md:gap-8 text-center"
                >
                    <div className="flex flex-col gap-1">
                        <span className="text-3xl font-bold">500+</span>
                        <span className="text-sm text-muted-foreground">Active Jobs</span>
                    </div>
                    <div className="flex flex-col gap-1">
                        <span className="text-3xl font-bold">10k+</span>
                        <span className="text-sm text-muted-foreground">Students</span>
                    </div>
                    <div className="flex flex-col gap-1">
                        <span className="text-3xl font-bold">50+</span>
                        <span className="text-sm text-muted-foreground">Companies</span>
                    </div>
                    <div className="flex flex-col gap-1">
                        <span className="text-3xl font-bold">100%</span>
                        <span className="text-sm text-muted-foreground">Free</span>
                    </div>
                </motion.div>
            </div>
        </section>
    );
}
