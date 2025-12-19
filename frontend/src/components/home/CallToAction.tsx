"use client";

import { Button } from "@/components/ui/button";
import Link from "next/link";

export function CallToAction() {
    return (
        <section className="py-24 bg-background">
            <div className="container px-4 md:px-6">
                <div className="flex flex-col items-center space-y-4 text-center">
                    <div className="space-y-2">
                        <h2 className="text-3xl font-bold tracking-tighter sm:text-4xl md:text-5xl">
                            Ready to Start Your Career?
                        </h2>
                        <p className="mx-auto max-w-[600px] text-muted-foreground md:text-xl">
                            Create your free profile today and get access to exclusive job openings and career tools.
                        </p>
                    </div>
                    <div className="space-x-4">
                        <Link href="/signup">
                            <Button size="lg" className="px-8">Get Started for Free</Button>
                        </Link>
                        <Link href="/jobs">
                            <Button variant="outline" size="lg">Browse Jobs</Button>
                        </Link>
                    </div>
                </div>
            </div>
        </section>
    );
}
