"use client";

import { useEffect, useState } from "react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { API_URL } from "@/lib/config";
import Link from "next/link";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import {
    MapPin, Building2, Clock, IndianRupee, ExternalLink,
    Bookmark, Share2, ArrowLeft, CheckCircle2,
    FileText, Mail, Wand2
} from "lucide-react";
import {
    Select,
    SelectContent,
    SelectItem,
    SelectTrigger,
    SelectValue,
} from "@/components/ui/select";

interface Job {
    id: number;
    title: string;
    company: string;
    location: string;
    salary: string;
    job_type: string;
    source_url: string;
    is_verified: boolean;
    posted_at: string;
    // Mock rich fields
    description?: string;
    responsibilities?: string[];
    skills?: string[];
    eligibility?: string[];
}

export default function JobDetailsClient({ id }: { id: string }) {
    const [job, setJob] = useState<Job | null>(null);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        if (id) {
            fetchJobDetails(Number(id));
        }
    }, [id]);

    const fetchJobDetails = async (jobId: number) => {
        setLoading(true);
        try {
            const res = await fetch(`${API_URL}/jobs/${jobId}`);
            if (res.ok) {
                const foundJob = await res.json();

                if (foundJob) {
                    // Enrich with mock data to match screenshot
                    setJob({
                        ...foundJob,
                        skills: foundJob.tags || ["SQL", "Power BI", "Linux Administration", "Business Intelligence", "Application Support"],
                        responsibilities: [
                            "Application Support: Monitor and support the N4 Terminal Operating System (TOS).",
                            "EDI (Electronic Data Interchange): Assist with message deployments and partner configurations.",
                            "Business Intelligence (BI): Support dashboards and reporting solutions using Power BI.",
                            "Infrastructure & Cloud: Gain exposure to server monitoring and networking fundamentals.",
                            "Operations Excellence: Address customer requests within defined SLAs."
                        ],
                        eligibility: [
                            "Recent graduate or early-career professional with a degree vs Computer Science/IT.",
                            "Strong analytical and problem-solving skills.",
                            "Good communication skills in English, both written and verbal."
                        ]
                    });
                }
            }
        } catch (error) {
            console.error("Failed to load job", error);
        } finally {
            setLoading(false);
        }
    };

    const handleApply = async () => {
        if (!job) return;

        try {
            const token = localStorage.getItem('token');
            if (token) {
                // Auto-track application
                await fetch(`${API_URL}/jobs/applications`, {
                    method: 'POST',
                    headers: {
                        'Content-Type': 'application/json',
                        'Authorization': `Bearer ${token}`
                    },
                    body: JSON.stringify({
                        job_id: job.id,
                        company_name: job.company,
                        job_title: job.title,
                        status: 'Applied',
                        location: job.location,
                        source: 'TalentID',
                        external_link: job.source_url
                    })
                });
            }
        } catch (error) {
            console.error("Failed to track application", error);
        }

        // Redirect to actual job URL
        window.open(job.source_url, '_blank');
    };

    if (loading) {
        return (
            <div className="min-h-screen bg-slate-50 flex items-center justify-center">
                <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-primary"></div>
            </div>
        );
    }

    if (!job) {
        return (
            <div className="min-h-screen bg-slate-50 flex items-center justify-center">
                <div className="text-center">
                    <h1 className="text-2xl font-bold mb-2">Job Not Found</h1>
                    <Link href="/jobs">
                        <Button>Browse Jobs</Button>
                    </Link>
                </div>
            </div>
        );
    }

    return (
        <div className="min-h-screen bg-slate-50 font-sans pb-20">
            {/* 1. Header Section */}
            <header className="bg-slate-900 pt-20 pb-24 relative overflow-hidden">
                <div className="absolute top-0 left-0 w-full h-full overflow-hidden z-0">
                    <div className="absolute -top-24 -right-24 w-96 h-96 bg-[#FF5722] rounded-full blur-3xl opacity-20"></div>
                    <div className="absolute top-1/2 -left-24 w-72 h-72 bg-blue-600 rounded-full blur-3xl opacity-20"></div>
                </div>

                <div className="container max-w-7xl px-4 relative z-10 text-white flex flex-col lg:flex-row justify-between gap-6">
                    {/* Left: Job Info */}
                    <div className="flex-1 space-y-4">
                        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/10 text-xs font-semibold backdrop-blur-sm border border-white/10">
                            <span className="w-2 h-2 rounded-full bg-green-400 animate-pulse"></span>
                            Actively Hiring
                        </div>
                        <h1 className="text-3xl md:text-5xl font-bold leading-tight">{job.title}</h1>
                        <div className="flex flex-wrap items-center gap-x-6 gap-y-2 text-slate-300 text-sm md:text-base">
                            <div className="flex items-center gap-2">
                                <Building2 className="h-4 w-4 text-[#FF5722]" />
                                <span className="text-white font-medium">{job.company}</span>
                            </div>
                            <div className="flex items-center gap-2">
                                <MapPin className="h-4 w-4 text-[#FF5722]" />
                                <span>{job.location}</span>
                            </div>
                            <div className="flex items-center gap-2">
                                <Clock className="h-4 w-4 text-[#FF5722]" />
                                <span>{job.posted_at || "Posted 2 days ago"}</span>
                            </div>
                            <div className="flex items-center gap-2">
                                <IndianRupee className="h-4 w-4 text-[#FF5722]" />
                                <span>{job.salary || "Not Disclosed"}</span>
                            </div>
                        </div>
                    </div>

                    {/* Right: AI Actions */}
                    <div className="w-full lg:w-72 flex flex-col gap-3">
                        <div className="flex items-center gap-2 text-sm font-semibold mb-1">
                            <Wand2 className="h-4 w-4" /> 1-Click AI Tools
                        </div>
                        <Button variant="secondary" className="w-full justify-between bg-white/10 hover:bg-white/20 text-white border-none h-10">
                            Generate Cover Letter <FileText className="h-4 w-4 opacity-70" />
                        </Button>
                        <Button variant="secondary" className="w-full justify-between bg-white/10 hover:bg-white/20 text-white border-none h-10">
                            Generate Cold Mail <Mail className="h-4 w-4 opacity-70" />
                        </Button>
                        <div className="flex gap-2 mt-2">
                            <a href={job.source_url} target="_blank" rel="noopener noreferrer" className="flex-1">
                                <Button className="w-full bg-white text-[#FF5722] hover:bg-orange-50 font-bold" onClick={handleApply}>
                                    Apply Now
                                </Button>
                            </a>
                            <Button variant="outline" className="border-white/40 text-white hover:bg-white/10 px-3">
                                <Bookmark className="h-5 w-5" />
                            </Button>
                            <Button variant="outline" className="border-white/40 text-white hover:bg-white/10 px-3">
                                <Share2 className="h-5 w-5" />
                            </Button>
                        </div>
                    </div>
                </div>
            </header>

            {/* 2. Main Content */}
            <div className="container max-w-7xl px-4 -mt-8 relative z-20 pb-20">
                <div className="flex flex-col lg:flex-row gap-8">

                    {/* Left Column (Details) */}
                    <div className="flex-1 space-y-6">
                        <Card className="border-none shadow-md">
                            <CardContent className="p-8 space-y-8">
                                {/* Overview */}
                                <div>
                                    <div className="border-l-4 border-[#FF5722] pl-4 mb-4">
                                        <h2 className="text-xl font-bold text-slate-900">Overview</h2>
                                    </div>
                                    <h3 className="text-lg font-semibold mb-2">Job Overview</h3>
                                    <p className="text-slate-600 leading-relaxed">
                                        {job.company} is seeking an enthusiastic <strong>{job.title}</strong> to join our team in {job.location}.
                                        This role offers a structured career path for recent graduates or early-career professionals
                                        eager to grow in application support, EDI, BI, or infrastructure domains.
                                    </p>
                                </div>

                                {/* Responsibilities */}
                                <div>
                                    <h3 className="text-lg font-semibold mb-4 text-slate-800">Key Responsibilities</h3>
                                    <ul className="space-y-3">
                                        {job.responsibilities?.map((item, i) => (
                                            <li key={i} className="flex gap-3 text-slate-600">
                                                <CheckCircle2 className="h-5 w-5 text-[#FF5722] flex-shrink-0 mt-0.5" />
                                                <span>{item}</span>
                                            </li>
                                        ))}
                                    </ul>
                                </div>

                                {/* Eligibility */}
                                <div>
                                    <h3 className="text-lg font-semibold mb-4 text-slate-800">Candidate Profile</h3>
                                    <ul className="space-y-3">
                                        {job.eligibility?.map((item, i) => (
                                            <li key={i} className="flex gap-3 text-slate-600">
                                                <div className="h-1.5 w-1.5 rounded-full bg-[#FF5722] mt-2 flex-shrink-0" />
                                                <span>{item}</span>
                                            </li>
                                        ))}
                                    </ul>
                                </div>
                            </CardContent>
                        </Card>

                        {/* Skills Card */}
                        <Card className="border-none shadow-md">
                            <CardContent className="p-8">
                                <div className="border-l-4 border-[#FF5722] pl-4 mb-6">
                                    <h2 className="text-xl font-bold text-slate-900">Key Skills</h2>
                                </div>
                                <div className="flex flex-wrap gap-2">
                                    {job.skills?.map((skill, i) => (
                                        <Badge key={i} variant="secondary" className="bg-orange-50 text-orange-700 hover:bg-orange-100 px-3 py-1 text-sm border-transparent">
                                            {skill}
                                        </Badge>
                                    ))}
                                </div>
                            </CardContent>
                        </Card>

                        {/* Batch Years */}
                        <Card className="border-none shadow-md">
                            <CardContent className="p-8">
                                <div className="border-l-4 border-[#FF5722] pl-4 mb-4">
                                    <h2 className="text-xl font-bold text-slate-900">Eligible Batch Years</h2>
                                </div>
                                <p className="text-slate-600 font-medium">2026, 2025, 2024, 2023</p>
                            </CardContent>
                        </Card>
                    </div>

                    {/* Right Column (Sidebar) */}
                    <div className="w-full lg:w-80 space-y-6">

                        {/* Search Widget */}
                        <Card className="border shadow-sm sticky top-24">
                            <CardHeader>
                                <CardTitle className="text-lg">Search Jobs</CardTitle>
                            </CardHeader>
                            <CardContent className="space-y-4">
                                <div className="space-y-2">
                                    <label className="text-xs font-semibold text-slate-500 uppercase">Job Type</label>
                                    <Select>
                                        <SelectTrigger><SelectValue placeholder="All Types" /></SelectTrigger>
                                        <SelectContent>
                                            <SelectItem value="full">Full Time</SelectItem>
                                            <SelectItem value="part">Internship</SelectItem>
                                        </SelectContent>
                                    </Select>
                                </div>
                                <div className="space-y-2">
                                    <label className="text-xs font-semibold text-slate-500 uppercase">Employment Type</label>
                                    <Select>
                                        <SelectTrigger><SelectValue placeholder="All Types" /></SelectTrigger>
                                        <SelectContent>
                                            <SelectItem value="full">Regular</SelectItem>
                                            <SelectItem value="contract">Contract</SelectItem>
                                        </SelectContent>
                                    </Select>
                                </div>
                                <div className="space-y-2">
                                    <label className="text-xs font-semibold text-slate-500 uppercase">Location</label>
                                    <Select>
                                        <SelectTrigger><SelectValue placeholder="Any Location" /></SelectTrigger>
                                        <SelectContent>
                                            <SelectItem value="bangalore">Bangalore</SelectItem>
                                            <SelectItem value="remote">Remote</SelectItem>
                                        </SelectContent>
                                    </Select>
                                </div>
                                <Button className="w-full bg-[#FF5722] hover:bg-[#E64A19] mt-2">Apply Filters</Button>
                                <p className="text-center text-xs text-muted-foreground cursor-pointer hover:underline">Clear all filters</p>
                            </CardContent>
                        </Card>

                        {/* Quick Links */}
                        <Card className="border shadow-sm">
                            <CardHeader>
                                <CardTitle className="text-lg">Quick Links</CardTitle>
                            </CardHeader>
                            <CardContent className="space-y-2">
                                {["All Jobs", "Fresher Jobs", "Internships", "Govt Jobs", "Off-Campus Drives"].map((link) => (
                                    <Link key={link} href="#" className="block text-sm text-slate-600 hover:text-[#FF5722] hover:bg-orange-50 p-2 rounded transition-colors">
                                        {link}
                                    </Link>
                                ))}
                            </CardContent>
                        </Card>

                    </div>
                </div>
            </div>
        </div>
    );
}
