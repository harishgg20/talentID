"use client";

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Briefcase, BookOpen, Wrench, ShieldCheck } from "lucide-react";

export function Features() {
    const features = [
        {
            title: "Verified Jobs",
            description: "Access 100% verified job listings directly from official career pages. No spam, no scams.",
            icon: ShieldCheck,
            color: "text-blue-500",
        },
        {
            title: "Skill Roadmaps",
            description: "Step-by-step guides to master Frontend, Backend, DSA, and System Design.",
            icon: BookOpen,
            color: "text-green-500",
        },
        {
            title: "Career Tools",
            description: "Free tools to optimize your resume, calculate tax, and track applications.",
            icon: Wrench,
            color: "text-orange-500",
        },
        {
            title: "Freshers Focused",
            description: "opportunities curated specifically for 0-2 years of experience.",
            icon: Briefcase,
            color: "text-purple-500",
        },
    ];

    return (
        <section className="py-16 bg-muted/50">
            <div className="container px-4 md:px-6">
                <div className="text-center mb-12">
                    <h2 className="text-3xl font-bold tracking-tighter sm:text-4xl md:text-5xl">
                        Everything you need to <span className="text-primary">Succeed</span>
                    </h2>
                    <p className="mx-auto max-w-[700px] text-muted-foreground mt-4 text-lg">
                        We provide the ecosystem for your career growth, from your first internship to your dream job.
                    </p>
                </div>

                <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
                    {features.map((feature) => (
                        <Card key={feature.title} className="border-none shadow-md hover:shadow-lg transition-shadow">
                            <CardHeader>
                                <feature.icon className={`h-10 w-10 ${feature.color} mb-2`} />
                                <CardTitle>{feature.title}</CardTitle>
                            </CardHeader>
                            <CardContent>
                                <p className="text-muted-foreground">{feature.description}</p>
                            </CardContent>
                        </Card>
                    ))}
                </div>
            </div>
        </section>
    );
}
