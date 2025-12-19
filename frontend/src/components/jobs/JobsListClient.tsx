"use client";

import { useEffect, useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import {
    Select,
    SelectContent,
    SelectItem,
    SelectTrigger,
    SelectValue,
} from "@/components/ui/select";
import { MapPin, Building2, Search, ShieldCheck, Bookmark, Briefcase, ChevronLeft, ChevronRight, X } from "lucide-react";
import { API_URL } from "@/lib/config";
import Link from "next/link";
import { usePathname } from "next/navigation";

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
    skills?: string[];
    experience?: string;
    logo?: string;
}

interface JobsListClientProps {
    defaultTab?: string;
}

export default function JobsListClient({ defaultTab = "all" }: JobsListClientProps) {
    const [activeTab, setActiveTab] = useState(defaultTab);
    const [jobs, setJobs] = useState<Job[]>([]);
    const [loading, setLoading] = useState(true);

    // Pagination & Filter States
    const [currentPage, setCurrentPage] = useState(1);
    const [totalPages, setTotalPages] = useState(1);
    const [searchTerm, setSearchTerm] = useState("");
    const [location, setLocation] = useState("");
    const [experience, setExperience] = useState("");

    useEffect(() => {
        setCurrentPage(1);
    }, [activeTab, location, searchTerm, experience]);

    useEffect(() => {
        fetchJobs();
    }, [activeTab, location, searchTerm, currentPage]);

    const fetchJobs = async () => {
        setLoading(true);
        try {
            let url = `${API_URL}/jobs?`;
            const params = new URLSearchParams();

            params.append("page", currentPage.toString());
            params.append("limit", "10");

            if (activeTab !== "all") {
                const typeMap: Record<string, string> = {
                    govt: "Government",
                    freshers: "Fresher",
                    internships: "Internship",
                    remote: "Remote"
                };
                // Handle singular/plural mismatch if needed, mostly handled by Navbar links matching keys here
                const key = activeTab === 'internship' ? 'internships' : activeTab;
                params.append("type", typeMap[key] || activeTab);
            }

            if (searchTerm) params.append("search", searchTerm);
            if (location && location !== "all") params.append("location", location);

            const res = await fetch(`${url}${params.toString()}`);

            if (res.ok) {
                const data = await res.json();

                const fetchedJobs = data.jobs || [];
                const total = data.total || 0;
                setTotalPages(data.totalPages || Math.ceil(total / 10) || 1);

                const enrichedJobs = fetchedJobs.map((job: Job) => ({
                    ...job,
                    skills: ["Java", "React", "SQL", "+2"],
                    experience: job.job_type === "Fresher" ? "0-1 years" : "0-3 years",
                    logo: `https://ui-avatars.com/api/?name=${job.company}&background=random&color=fff`,
                }));

                setJobs(enrichedJobs);
            } else {
                console.error("❌ API Error:", res.status, res.statusText);
            }
        } catch (error) {
            console.error("Failed to fetch jobs", error);
        } finally {
            setLoading(false);
        }
    };

    const renderPagination = () => {
        if (totalPages <= 1) return null;

        const pages = [];
        pages.push(
            <Button key="prev" variant="outline" size="icon" disabled={currentPage === 1} onClick={() => setCurrentPage(p => p - 1)} className="h-8 w-8"><ChevronLeft className="h-4 w-4" /></Button>
        );
        for (let i = 1; i <= Math.min(totalPages, 5); i++) {
            pages.push(
                <Button key={i} variant={currentPage === i ? "default" : "outline"} onClick={() => setCurrentPage(i)} className={`h-8 w-8 ${currentPage === i ? "bg-[#FF5722] hover:bg-[#F4511E]" : ""}`}>{i}</Button>
            );
        }
        pages.push(
            <Button key="next" variant="outline" size="icon" disabled={currentPage === totalPages} onClick={() => setCurrentPage(p => p + 1)} className="h-8 w-8"><ChevronRight className="h-4 w-4" /></Button>
        );
        return <div className="flex justify-center gap-2 mt-8">{pages}</div>;
    };

    return (
        <div className="min-h-screen bg-slate-50 font-sans">
            {/* 1. Full Width Header Banner */}
            <div className="bg-[#FF5722] py-10 text-white font-sans">
                <div className="container max-w-7xl px-4">
                    <div className="flex flex-col md:flex-row justify-between items-center gap-6">
                        {/* Left Side */}
                        <div className="max-w-2xl">
                            <h1 className="text-3xl md:text-4xl font-bold mb-3">Find Your Dream Job</h1>
                            <p className="text-orange-50 text-base font-medium">Discover the latest job opportunities from top companies. Filter by experience, location, and more.</p>
                        </div>

                        {/* Right Side: Search & Tags */}
                        <div className="w-full md:w-auto flex flex-col items-end gap-3">
                            <div className="bg-white p-1.5 rounded-lg flex items-center gap-2 w-full md:w-96 shadow-lg">
                                <Search className="h-5 w-5 text-gray-400 ml-2" />
                                <Input
                                    className="border-none shadow-none focus-visible:ring-0 text-gray-800 h-9"
                                    placeholder="Search jobs..."
                                    value={searchTerm}
                                    onChange={(e) => setSearchTerm(e.target.value)}
                                />
                                <Button className="bg-[#FF5722] hover:bg-[#F4511E] text-white h-9 px-6 rounded-md font-bold" onClick={fetchJobs}>Search</Button>
                            </div>
                            {/* Popular Tags Pills */}
                            <div className="flex flex-wrap gap-2 justify-end">
                                {["Software Developer", "Data Analyst", "Frontend Developer", "Backend Developer", "DevOps Engineer"].map(tag => (
                                    <span key={tag} className="px-3 py-1 bg-white/10 hover:bg-white/20 rounded-full text-xs font-medium cursor-pointer transition-colors border border-white/10">
                                        {tag}
                                    </span>
                                ))}
                            </div>
                        </div>
                    </div>
                </div>
            </div>

            {/* 2. Main Layout */}
            <div className="container max-w-7xl py-8">
                <div className="flex flex-col lg:flex-row gap-8">

                    {/* Left/Center Column: Job List */}
                    <div className="flex-1">

                        {/* Top Pills */}
                        <div className="flex flex-wrap gap-2 mb-6 border-b pb-4">
                            {['all', 'freshers', 'internships', 'full-time', 'remote'].map((tab) => (
                                <Badge
                                    key={tab}
                                    variant={activeTab === tab ? "default" : "outline"}
                                    className={`cursor-pointer px-4 py-1.5 rounded-full text-sm font-medium transition-colors ${activeTab === tab
                                        ? "bg-[#FF5722] hover:bg-[#F4511E] border-transparent"
                                        : "bg-white text-slate-600 border-slate-200 hover:border-[#FF5722] hover:text-[#FF5722]"
                                        }`}
                                    onClick={() => setActiveTab(tab)}
                                >
                                    {tab === 'all' ? 'All Jobs' : tab.charAt(0).toUpperCase() + tab.slice(1)}
                                </Badge>
                            ))}
                        </div>

                        <div className="flex justify-between items-center mb-4">
                            <p className="text-sm font-semibold text-slate-500">{jobs.length} jobs found</p>
                        </div>

                        <div className="space-y-4">
                            {loading && <div className="text-center py-10">Loading jobs...</div>}
                            {!loading && jobs.length === 0 && <div className="text-center py-10 text-slate-500">No jobs found.</div>}

                            {!loading && jobs.map((job, index) => (
                                <div key={job.id}>
                                    <Card className="group hover:shadow-lg transition-all border-slate-200 bg-white overflow-hidden rounded-xl">
                                        <CardContent className="p-5">
                                            <div className="flex gap-4">
                                                {/* Logo */}
                                                <div className="h-12 w-12 rounded-full border p-1 flex-shrink-0 bg-white shadow-sm flex items-center justify-center">
                                                    <img src={job.logo} alt={job.company} className="h-8 w-8 object-contain" />
                                                </div>

                                                {/* Content */}
                                                <div className="flex-1 min-w-0">
                                                    <div className="flex justify-between items-start">
                                                        <div>
                                                            <h3 className="font-bold text-slate-900 text-lg leading-tight mb-1 group-hover:text-[#FF5722] transition-colors truncate">{job.title}</h3>
                                                            <p className="text-sm text-slate-500 font-medium">{job.company} • {job.location}</p>
                                                        </div>
                                                        <div className="text-right hidden sm:block">
                                                            <span className="text-sm font-bold text-emerald-600 block">{job.salary || "₹3L - ₹5L LPA"}</span>
                                                            <span className="text-[11px] text-slate-400">12 hours ago</span>
                                                        </div>
                                                    </div>

                                                    <div className="flex flex-wrap items-center gap-2 mt-3">
                                                        <span className="flex items-center text-[11px] text-slate-600 bg-slate-100 px-2.5 py-1 rounded font-medium">
                                                            <Briefcase className="h-3 w-3 mr-1.5 text-slate-400" /> {job.experience}
                                                        </span>

                                                        {/* Dynamic Job Type Pills */}
                                                        {/* Full Time / Part Time */}
                                                        {(job.job_type.toLowerCase().includes('full') || !job.job_type) && (
                                                            <span className="text-[11px] text-orange-600 bg-orange-50 px-2.5 py-1 rounded font-medium">
                                                                full-time
                                                            </span>
                                                        )}

                                                        {/* Internship */}
                                                        {(job.job_type.toLowerCase().includes('intern') || job.title.toLowerCase().includes('intern')) && (
                                                            <span className="text-[11px] text-purple-600 bg-purple-50 px-2.5 py-1 rounded font-medium">
                                                                Internship
                                                            </span>
                                                        )}

                                                        {/* Fresher */}
                                                        {(job.job_type.toLowerCase().includes('fresh') || job.title.toLowerCase().includes('fresh') || job.title.toLowerCase().includes('trainee') || job.title.toLowerCase().includes('junior') || job.experience === '0-1 years') && (
                                                            <span className="text-[11px] text-emerald-600 bg-emerald-50 px-2.5 py-1 rounded font-medium">
                                                                Fresher
                                                            </span>
                                                        )}

                                                        {job.is_verified && (
                                                            <span className="text-[11px] text-blue-600 bg-blue-50 px-2.5 py-1 rounded font-medium flex items-center">
                                                                <ShieldCheck className="h-3 w-3 mr-1" /> Verified
                                                            </span>
                                                        )}
                                                    </div>

                                                    <div className="flex flex-wrap gap-2 mt-3">
                                                        {job.skills?.slice(0, 4).map(skill => (
                                                            <span key={skill} className="text-[11px] text-slate-600 bg-slate-50 border border-slate-200 px-2 py-0.5 rounded-full font-medium">{skill}</span>
                                                        ))}
                                                        <span className="text-[10px] text-slate-400 py-0.5 px-1 font-medium">+4 more</span>
                                                    </div>
                                                </div>

                                                {/* Actions */}
                                                <div className="flex flex-col gap-3 justify-center min-w-[120px]">
                                                    <Link href={`/jobs/${job.id}`}>
                                                        <Button size="sm" className="bg-[#1e293b] hover:bg-[#0f172a] text-white text-xs font-semibold h-9 px-4 w-full rounded-lg">View Details</Button>
                                                    </Link>
                                                    <Button size="sm" variant="outline" className="text-xs font-semibold h-9 px-4 w-full rounded-lg border-slate-300 text-slate-700 hover:bg-slate-50">Save Job</Button>
                                                </div>
                                            </div>
                                        </CardContent>
                                    </Card>

                                    {/* Mock Ad Banner after 3rd item (index 2) */}
                                    {index === 2 && (
                                        <div className="my-6 rounded-xl overflow-hidden shadow-sm relative group cursor-pointer">
                                            <div className="bg-gradient-to-r from-pink-100 to-purple-100 p-6 flex justify-between items-center">
                                                <div>
                                                    <Badge className="bg-purple-600 hover:bg-purple-700 mb-2">Ad</Badge>
                                                    <h3 className="text-lg font-bold text-slate-800">Your Local Vision Experts</h3>
                                                    <p className="text-sm text-slate-600">Spectacles start at ₹999*</p>
                                                </div>
                                                <Button className="bg-black text-white rounded-full px-6">Contact Us</Button>
                                            </div>
                                        </div>
                                    )}
                                </div>
                            ))}
                        </div>

                        {renderPagination()}
                    </div>

                    {/* Right Sidebar */}
                    <div className="w-full lg:w-72 space-y-6 flex-shrink-0">

                        {/* Discover More */}
                        <div className="flex gap-2 items-center justify-end text-xs text-blue-600 cursor-pointer">
                            Discover more <ChevronRight className="h-3 w-3" />
                        </div>

                        {/* Search Widget */}
                        <Card className="border shadow-sm bg-white">
                            <CardHeader className="pb-3 border-b">
                                <CardTitle className="text-sm font-bold text-slate-800">Search Jobs</CardTitle>
                            </CardHeader>
                            <CardContent className="space-y-4 pt-4">
                                <div className="space-y-1.5">
                                    <label className="text-xs font-semibold text-slate-500">Job Type</label>
                                    <Select onValueChange={(v) => activeTab !== v && setActiveTab(v)} value={activeTab}>
                                        <SelectTrigger className="h-9 text-xs"><SelectValue placeholder="All Types" /></SelectTrigger>
                                        <SelectContent>
                                            <SelectItem value="all">All Types</SelectItem>
                                            <SelectItem value="freshers">Freshers</SelectItem>
                                            <SelectItem value="internships">Internships</SelectItem>
                                        </SelectContent>
                                    </Select>
                                </div>
                                <div className="space-y-1.5">
                                    <label className="text-xs font-semibold text-slate-500">Employment Type</label>
                                    <Select>
                                        <SelectTrigger className="h-9 text-xs"><SelectValue placeholder="Any" /></SelectTrigger>
                                        <SelectContent>
                                            <SelectItem value="full">Full Time</SelectItem>
                                            <SelectItem value="part">Part Time</SelectItem>
                                        </SelectContent>
                                    </Select>
                                </div>
                                <div className="space-y-1.5">
                                    <label className="text-xs font-semibold text-slate-500">Location</label>
                                    <Input
                                        placeholder="e.g. Bangalore"
                                        className="h-9 text-xs"
                                        value={location}
                                        onChange={(e) => setLocation(e.target.value)}
                                    />
                                </div>

                                <Button className="w-full bg-[#FF5722] hover:bg-[#E64A19] text-white h-9 text-xs font-bold mt-2" onClick={fetchJobs}>
                                    Apply Filters
                                </Button>
                                <p className="text-center text-[10px] text-slate-400 cursor-pointer hover:underline" onClick={() => { setActiveTab("all"); setLocation(""); }}>
                                    Clear all filters
                                </p>
                            </CardContent>
                        </Card>

                        {/* Quick Links */}
                        <Card className="border shadow-sm bg-white">
                            <CardHeader className="pb-3 border-b">
                                <CardTitle className="text-sm font-bold text-slate-800">Quick Links</CardTitle>
                            </CardHeader>
                            <CardContent className="pt-4 space-y-2">
                                {["Software Developer", "Data Analyst", "Business Developer", "Medical Bootcamps", "Design Engineer"].map(tag => (
                                    <div key={tag} className="flex justify-between items-center text-xs text-slate-600 hover:text-[#FF5722] cursor-pointer group">
                                        <span>{tag}</span>
                                        <ChevronRight className="h-3 w-3 opacity-0 group-hover:opacity-100 transition-opacity" />
                                    </div>
                                ))}
                            </CardContent>
                        </Card>

                    </div>
                </div>
            </div>
        </div>
    );
}
