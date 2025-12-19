"use client";

import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { MapPin, Building2, Clock, IndianRupee } from "lucide-react";
import Link from "next/link";

export function FeaturedJobs() {
    // Mock Data - In real app this comes from API
    const jobs = [
        {
            id: 1,
            role: "SDE - 1 (Frontend)",
            company: "TechCorp",
            location: "Bangalore",
            type: "Full-time",
            salary: "12-18 LPA",
            posted: "2d ago",
            verified: true
        },
        {
            id: 2,
            role: "Backend Intern",
            company: "StartupZ",
            location: "Remote",
            type: "Internship",
            salary: "30k/mo",
            posted: "4h ago",
            verified: true
        },
        {
            id: 3,
            role: "Graduate Trainee",
            company: "BigSystems",
            location: "Hyderabad",
            type: "Fresher",
            salary: "6-9 LPA",
            posted: "1d ago",
            verified: true
        }
    ];

    return (
        <section className="py-16">
            <div className="container px-4 md:px-6">
                <div className="flex flex-col md:flex-row justify-between items-center mb-8 gap-4">
                    <div className="text-center md:text-left">
                        <h2 className="text-3xl font-bold tracking-tighter">Featured Opportunities</h2>
                        <p className="text-muted-foreground mt-2">Verified jobs from top companies</p>
                    </div>
                    <Link href="/jobs">
                        <Button variant="outline">View All Jobs</Button>
                    </Link>
                </div>

                <div className="grid gap-6 md:grid-cols-3">
                    {jobs.map((job) => (
                        <div key={job.id} className="group relative rounded-lg border p-6 hover:border-primary transition-colors bg-card text-card-foreground shadow-sm">
                            <div className="flex justify-between items-start mb-4">
                                <div className="p-2 bg-primary/10 rounded-lg">
                                    <Building2 className="h-6 w-6 text-primary" />
                                </div>
                                {job.verified && (
                                    <Badge variant="secondary" className="bg-green-100 text-green-700 hover:bg-green-100">Verified</Badge>
                                )}
                            </div>

                            <h3 className="text-xl font-bold mb-1 group-hover:text-primary transition-colors">{job.role}</h3>
                            <p className="text-sm font-medium text-muted-foreground mb-4">{job.company}</p>

                            <div className="space-y-2 mb-6">
                                <div className="flex items-center text-sm text-muted-foreground">
                                    <MapPin className="mr-2 h-4 w-4" /> {job.location}
                                </div>
                                <div className="flex items-center text-sm text-muted-foreground">
                                    <IndianRupee className="mr-2 h-4 w-4" /> {job.salary}
                                </div>
                                <div className="flex items-center text-sm text-muted-foreground">
                                    <Clock className="mr-2 h-4 w-4" /> {job.posted}
                                </div>
                            </div>

                            <Button className="w-full">Apply Now</Button>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
}
