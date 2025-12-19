
"use client";

import { useState, useEffect } from "react";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Trash2, Briefcase, MapPin, ExternalLink } from "lucide-react";
import { API_URL } from "@/lib/config";
import { Badge } from "@/components/ui/badge";

interface SavedJob {
    id: number;
    job_title: string;
    company: string;
    location: string;
    salary: string;
    job_link: string;
    created_at: string;
}

export default function SavedJobsTab() {
    const [savedJobs, setSavedJobs] = useState<SavedJob[]>([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const fetchSavedJobs = async () => {
            const token = localStorage.getItem('token');
            try {
                const res = await fetch(`${API_URL}/saved-jobs`, {
                    headers: { Authorization: `Bearer ${token}` }
                });
                if (res.ok) {
                    const data = await res.json();
                    setSavedJobs(data);
                }
            } catch (error) {
                console.error(error);
            } finally {
                setLoading(false);
            }
        };
        fetchSavedJobs();
    }, []);

    const handleDelete = async (id: number) => {
        const token = localStorage.getItem('token');
        try {
            await fetch(`${API_URL}/saved-jobs/${id}`, {
                method: "DELETE",
                headers: { Authorization: `Bearer ${token}` }
            });
            setSavedJobs(savedJobs.filter(job => job.id !== id));
        } catch (error) {
            console.error(error);
        }
    };

    return (
        <div className="space-y-6">
            <h3 className="text-xl font-bold text-slate-800">Saved Jobs</h3>

            <div className="space-y-4">
                {savedJobs.length === 0 && !loading && <div className="text-center py-8 text-slate-500">No saved jobs yet.</div>}

                {savedJobs.map((job) => (
                    <Card key={job.id} className="border border-slate-200 hover:shadow-md transition-shadow">
                        <CardContent className="p-6 flex flex-col sm:flex-row justify-between items-start gap-4">
                            <div className="space-y-2">
                                <h4 className="text-lg font-bold text-slate-900">{job.job_title}</h4>
                                <div className="flex items-center text-slate-600 gap-2">
                                    <Briefcase size={16} /> <span className="font-semibold">{job.company}</span>
                                </div>
                                <div className="flex flex-wrap gap-4 text-sm text-slate-500">
                                    <span className="flex items-center gap-1"><MapPin size={14} /> {job.location || 'Remote'}</span>
                                    {job.salary && <span className="bg-green-50 text-green-700 px-2 py-0.5 rounded border border-green-100">{job.salary}</span>}
                                    <span className="text-xs text-slate-400">Saved on {new Date(job.created_at).toLocaleDateString()}</span>
                                </div>
                            </div>

                            <div className="flex flex-col sm:flex-row gap-2 w-full sm:w-auto">
                                <Button size="sm" variant="outline" className="text-red-500 hover:text-red-700 hover:bg-red-50" onClick={() => handleDelete(job.id)}>
                                    <Trash2 size={16} />
                                </Button>
                                {job.job_link && (
                                    <Button size="sm" className="bg-[#FF5722] hover:bg-[#F4511E] text-white" asChild>
                                        <a href={job.job_link} target="_blank" rel="noopener noreferrer">
                                            Apply Now <ExternalLink size={14} className="ml-2" />
                                        </a>
                                    </Button>
                                )}
                            </div>
                        </CardContent>
                    </Card>
                ))}
            </div>
        </div>
    );
}
