
"use client";

import { useEffect, useState } from "react";
import { Card, CardContent } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Search, ExternalLink, Calendar, MapPin, MoreHorizontal } from "lucide-react";
import { AddApplicationModal } from "@/components/tracker/AddApplicationModal";
import { API_URL } from "@/lib/config";
import { format } from "date-fns";

interface Application {
    id: string;
    company_name: string;
    job_title: string;
    status: string;
    location: string;
    applied_at: string;
    source: string;
    external_link?: string;
}

interface Stats {
    total: string;
    applied: string;
    interview: string;
    assessment: string;
    offer: string;
    rejected: string;
    saved: string;
    withdrawn: string;
}

export default function JobTrackerPage() {
    const [applications, setApplications] = useState<Application[]>([]);
    const [stats, setStats] = useState<Stats | null>(null);
    const [loading, setLoading] = useState(true);
    const [search, setSearch] = useState("");

    const fetchApplications = async () => {
        try {
            const token = localStorage.getItem('token');
            const res = await fetch(`${API_URL}/jobs/applications`, {
                headers: {
                    'Authorization': `Bearer ${token}`
                }
            });
            if (res.ok) {
                const data = await res.json();
                setApplications(data.applications);
                setStats(data.stats);
            }
        } catch (error) {
            console.error("Failed to fetch applications", error);
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        fetchApplications();
    }, []);

    const getStatusColor = (status: string) => {
        switch (status.toLowerCase()) {
            case 'applied': return 'bg-blue-100 text-blue-700 border-blue-200';
            case 'interview': return 'bg-purple-100 text-purple-700 border-purple-200';
            case 'offer': return 'bg-green-100 text-green-700 border-green-200';
            case 'rejected': return 'bg-red-100 text-red-700 border-red-200';
            case 'saved': return 'bg-slate-100 text-slate-700 border-slate-200';
            default: return 'bg-slate-100 text-slate-700';
        }
    };

    const filteredApps = applications.filter(app =>
        app.company_name.toLowerCase().includes(search.toLowerCase()) ||
        app.job_title.toLowerCase().includes(search.toLowerCase())
    );

    return (
        <div className="min-h-screen bg-slate-50 font-sans pb-20">
            {/* Header */}
            <div className="bg-[#FF5722] py-8 text-white">
                <div className="container max-w-7xl flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
                    <div>
                        <h1 className="text-3xl font-bold mb-2">Job Applications Tracker</h1>
                        <p className="text-orange-100 opacity-90">Track and manage your job applications in one place.</p>
                    </div>
                    <div className="flex items-center gap-4">
                        <span className="text-sm bg-white/20 px-3 py-1 rounded-full">{stats?.total || 0} applications tracked</span>
                        <AddApplicationModal onSuccess={fetchApplications} />
                    </div>
                </div>
            </div>

            <div className="container max-w-7xl -mt-8">
                {/* Stats Grid */}
                <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4 mb-8">
                    {[
                        { label: 'Applied', count: stats?.applied, color: 'text-blue-600', bg: 'bg-white' },
                        { label: 'Interview', count: stats?.interview, color: 'text-purple-600', bg: 'bg-purple-50' },
                        { label: 'Assessment', count: stats?.assessment, color: 'text-orange-600', bg: 'bg-orange-50' },
                        { label: 'Offer', count: stats?.offer, color: 'text-green-600', bg: 'bg-green-50' },
                        { label: 'Rejected', count: stats?.rejected, color: 'text-red-500', bg: 'bg-red-50' },
                        { label: 'Saved', count: stats?.saved, color: 'text-slate-600', bg: 'bg-slate-100' },
                    ].map((stat) => (
                        <Card key={stat.label} className={`${stat.bg} border-none shadow-sm`}>
                            <CardContent className="p-4 flex flex-col items-center justify-center text-center">
                                <div className={`text-2xl font-bold ${stat.color} mb-1`}>{stat.count || 0}</div>
                                <div className="text-xs text-slate-500 uppercase font-medium">{stat.label}</div>
                            </CardContent>
                        </Card>
                    ))}
                </div>

                {/* Filters & Search */}
                <div className="bg-white p-4 rounded-xl border border-slate-200 shadow-sm mb-6 flex gap-4">
                    <div className="relative flex-1">
                        <Search className="absolute left-3 top-3 h-4 w-4 text-slate-400" />
                        <Input
                            placeholder="Search by job title or company..."
                            className="pl-10 border-slate-200"
                            value={search}
                            onChange={(e) => setSearch(e.target.value)}
                        />
                    </div>
                    <Button className="bg-[#FF5722] hover:bg-[#F4511E]">Search</Button>
                </div>

                {/* Table Header */}
                <div className="bg-white rounded-t-xl border border-slate-200 border-b-0 px-6 py-4 grid grid-cols-12 gap-4 text-xs font-bold text-slate-500 uppercase tracking-wider">
                    <div className="col-span-4">Job Title</div>
                    <div className="col-span-2">Company</div>
                    <div className="col-span-2">Date</div>
                    <div className="col-span-2">Status</div>
                    <div className="col-span-1">Source</div>
                    <div className="col-span-1 text-right">Actions</div>
                </div>

                {/* Table Body */}
                <div className="space-y-2">
                    {filteredApps.map((app) => (
                        <div key={app.id} className="bg-white rounded-xl border border-slate-200 p-4 grid grid-cols-12 gap-4 items-center hover:shadow-md transition-shadow">
                            <div className="col-span-4">
                                <div className="font-bold text-slate-800 text-sm mb-1">{app.job_title}</div>
                                {app.external_link ? (
                                    <a href={app.external_link} target="_blank" className="text-xs text-blue-500 flex items-center gap-1 hover:underline">
                                        View Job <ExternalLink size={10} />
                                    </a>
                                ) : (
                                    <span className="text-xs text-slate-400">No link</span>
                                )}
                            </div>
                            <div className="col-span-2 flex items-center gap-2">
                                {/* Logo placeholder */}
                                <div className="h-8 w-8 rounded bg-slate-100 flex items-center justify-center text-xs font-bold text-slate-500">
                                    {app.company_name.substring(0, 2).toUpperCase()}
                                </div>
                                <span className="font-medium text-slate-700 text-sm">{app.company_name}</span>
                            </div>
                            <div className="col-span-2 flex items-center gap-2 text-slate-500 text-sm">
                                <Calendar size={14} />
                                {format(new Date(app.applied_at), 'd MMM yyyy')}
                            </div>
                            <div className="col-span-2">
                                <span className={`px-2 py-1 rounded-full text-xs font-medium border ${getStatusColor(app.status)}`}>
                                    {app.status}
                                </span>
                            </div>
                            <div className="col-span-1 text-slate-500 text-sm">
                                {app.source}
                            </div>
                            <div className="col-span-1 text-right">
                                <Button variant="ghost" size="icon" className="h-8 w-8 text-slate-400 hover:text-slate-600">
                                    <MoreHorizontal size={16} />
                                </Button>
                            </div>
                        </div>
                    ))}

                    {filteredApps.length === 0 && (
                        <div className="text-center py-20 text-slate-500">
                            No applications found. Start tracking now!
                        </div>
                    )}
                </div>
            </div>
        </div>
    );
}
