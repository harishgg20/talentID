"use client";

import { Button } from "@/components/ui/button";
import { MessageCircle, Send } from "lucide-react";

export function Community() {
    return (
        <section className="py-16 bg-primary/5 border-y">
            <div className="container px-4 md:px-6 text-center">
                <h2 className="text-3xl font-bold tracking-tighter mb-4">Join 50,000+ Students</h2>
                <p className="text-xl text-muted-foreground mb-8 max-w-[600px] mx-auto">
                    Connect with peers, get resume reviews, and stay updated with the latest job alerts in our vibrant community.
                </p>
                <div className="flex flex-col sm:flex-row gap-4 justify-center">
                    <Button size="lg" className="bg-[#5865F2] hover:bg-[#4752C4] gap-2">
                        <MessageCircle className="h-5 w-5" />
                        Join Discord
                    </Button>
                    <Button size="lg" className="bg-[#229ED9] hover:bg-[#1A7DB3] gap-2">
                        <Send className="h-5 w-5" />
                        Join Telegram
                    </Button>
                </div>
            </div>
        </section>
    );
}
