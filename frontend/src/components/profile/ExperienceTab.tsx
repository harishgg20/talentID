
"use client";

import { useState } from "react";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import { Plus, Edit2, Trash2, Briefcase } from "lucide-react";
import { API_URL } from "@/lib/config";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";

interface Experience {
    id: number;
    job_title: string;
    company_name: string;
    employment_type: string;
    location: string;
    start_date: string;
    end_date: string;
    description: string;
}

export default function ExperienceTab({ readOnly = false }: { readOnly?: boolean }) {
    const [experiences, setExperiences] = useState<Experience[]>([]);
    const [loading, setLoading] = useState(true);
    const [isOpen, setIsOpen] = useState(false);
    const [formData, setFormData] = useState({
        job_title: "",
        company_name: "",
        employment_type: "Full-time",
        location: "",
        start_month: "",
        start_year: "",
        end_month: "",
        end_year: "",
        description: ""
    });

    // Helper for Month/Year Selectors
    const months = ["January", "February", "March", "April", "May", "June", "July", "August", "September", "October", "November", "December"];
    const years = Array.from({ length: 30 }, (_, i) => (new Date().getFullYear() - i).toString());

    // Fetch Experience on mount
    useState(() => {
        const fetchExperience = async () => {
            const token = localStorage.getItem('token');
            try {
                const res = await fetch(`${API_URL}/experience`, {
                    headers: { Authorization: `Bearer ${token}` }
                });
                if (res.ok) {
                    const data = await res.json();
                    setExperiences(data);
                }
            } catch (error) {
                console.error(error);
            } finally {
                setLoading(false);
            }
        };
        fetchExperience();
    });

    const handleSubmit = async () => {
        const token = localStorage.getItem('token');

        // Construct ISO Dates from Month/Year
        const start_date = formData.start_month && formData.start_year ? new Date(`${formData.start_month} 1, ${formData.start_year}`).toISOString() : null;
        const end_date = formData.end_month && formData.end_year ? new Date(`${formData.end_month} 1, ${formData.end_year}`).toISOString() : null;

        try {
            const res = await fetch(`${API_URL}/experience`, {
                method: "POST",
                headers: {
                    "Content-Type": "application/json",
                    Authorization: `Bearer ${token}`
                },
                body: JSON.stringify({
                    job_title: formData.job_title,
                    company_name: formData.company_name,
                    employment_type: formData.employment_type,
                    location: formData.location,
                    start_date,
                    end_date,
                    description: formData.description
                })
            });

            if (res.ok) {
                const newExp = await res.json();
                setExperiences([newExp, ...experiences]);
                setIsOpen(false);
                setFormData({
                    job_title: "",
                    company_name: "",
                    employment_type: "Full-time",
                    location: "",
                    start_month: "",
                    start_year: "",
                    end_month: "",
                    end_year: "",
                    description: ""
                });
            }
        } catch (error) {
            console.error(error);
        }
    };

    return (
        <div className="space-y-6">
            <div className="flex justify-between items-center">
                {!readOnly && <h3 className="text-xl font-bold text-slate-800">Work Experience</h3>}
                {!readOnly && (
                    <Dialog open={isOpen} onOpenChange={setIsOpen}>
                        <DialogTrigger asChild>
                            <Button className="bg-[#FF5722] hover:bg-[#F4511E] text-white">
                                <Plus size={16} className="mr-2" /> Add Experience
                            </Button>
                        </DialogTrigger>
                        <DialogContent className="bg-white sm:max-w-xl border border-slate-200 shadow-xl">
                            <DialogHeader>
                                <DialogTitle className="text-xl font-bold text-slate-900">Add Experience</DialogTitle>
                            </DialogHeader>
                            <div className="space-y-4 py-4">
                                <div className="space-y-2">
                                    <Input
                                        placeholder="e.g. Software Engineer"
                                        className="bg-white border-slate-300"
                                        value={formData.job_title}
                                        onChange={(e) => setFormData({ ...formData, job_title: e.target.value })}
                                    />
                                </div>

                                <div className="space-y-2">
                                    <Input
                                        placeholder="e.g. Acme Corporation"
                                        className="bg-white border-slate-300"
                                        value={formData.company_name}
                                        onChange={(e) => setFormData({ ...formData, company_name: e.target.value })}
                                    />
                                </div>

                                <div className="space-y-2">
                                    <Select value={formData.employment_type} onValueChange={(val) => setFormData({ ...formData, employment_type: val })}>
                                        <SelectTrigger className="bg-white border-slate-300">
                                            <SelectValue placeholder="Full-time" />
                                        </SelectTrigger>
                                        <SelectContent>
                                            <SelectItem value="Full-time">Full-time</SelectItem>
                                            <SelectItem value="Part-time">Part-time</SelectItem>
                                            <SelectItem value="Internship">Internship</SelectItem>
                                            <SelectItem value="Contract">Contract</SelectItem>
                                            <SelectItem value="Freelance">Freelance</SelectItem>
                                        </SelectContent>
                                    </Select>
                                </div>

                                <div className="space-y-2">
                                    <Input
                                        placeholder="e.g. New York, NY or Remote"
                                        className="bg-white border-slate-300"
                                        value={formData.location}
                                        onChange={(e) => setFormData({ ...formData, location: e.target.value })}
                                    />
                                </div>

                                <div className="grid grid-cols-2 gap-4">
                                    <div className="space-y-2">
                                        <div className="flex gap-2">
                                            <Select value={formData.start_month} onValueChange={(val) => setFormData({ ...formData, start_month: val })}>
                                                <SelectTrigger className="bg-white border-slate-300 w-full"><SelectValue placeholder="Select month" /></SelectTrigger>
                                                <SelectContent>{months.map(m => <SelectItem key={m} value={m}>{m}</SelectItem>)}</SelectContent>
                                            </Select>
                                            <Select value={formData.start_year} onValueChange={(val) => setFormData({ ...formData, start_year: val })}>
                                                <SelectTrigger className="bg-white border-slate-300 w-full"><SelectValue placeholder="Select year" /></SelectTrigger>
                                                <SelectContent>{years.map(y => <SelectItem key={y} value={y}>{y}</SelectItem>)}</SelectContent>
                                            </Select>
                                        </div>
                                    </div>
                                    <div className="space-y-2">
                                        <div className="flex gap-2">
                                            <Select value={formData.end_month} onValueChange={(val) => setFormData({ ...formData, end_month: val })}>
                                                <SelectTrigger className="bg-white border-slate-300 w-full"><SelectValue placeholder="Select month" /></SelectTrigger>
                                                <SelectContent>{months.map(m => <SelectItem key={m} value={m}>{m}</SelectItem>)}</SelectContent>
                                            </Select>
                                            <Select value={formData.end_year} onValueChange={(val) => setFormData({ ...formData, end_year: val })}>
                                                <SelectTrigger className="bg-white border-slate-300 w-full"><SelectValue placeholder="Select year" /></SelectTrigger>
                                                <SelectContent>{years.map(y => <SelectItem key={y} value={y}>{y}</SelectItem>)}</SelectContent>
                                            </Select>
                                        </div>
                                    </div>
                                </div>

                                <div className="space-y-2">
                                    <Textarea
                                        placeholder="Brief description of your role and achievements..."
                                        className="bg-white border-slate-300 min-h-[100px]"
                                        value={formData.description}
                                        onChange={(e) => setFormData({ ...formData, description: e.target.value })}
                                    />
                                </div>

                                <Button className="w-full bg-[#FF5722] hover:bg-[#F4511E] text-white mt-4" onClick={handleSubmit}>
                                    Save Experience
                                </Button>
                            </div>
                        </DialogContent>
                    </Dialog>
                )}
            </div>

            <div className="grid gap-4">
                {experiences.map((exp) => (
                    <Card key={exp.id} className="border border-slate-200 shadow-sm hover:shadow-md transition-shadow">
                        <CardContent className="p-6">
                            <div className="flex justify-between items-start mb-2">
                                <div className="flex items-start gap-4">
                                    <div className="w-12 h-12 rounded-lg bg-orange-50 text-orange-600 flex items-center justify-center flex-shrink-0">
                                        <Briefcase size={24} />
                                    </div>
                                    <div>
                                        <h4 className="text-lg font-bold text-slate-900">{exp.job_title}</h4>
                                        <p className="text-sm font-medium text-slate-700">{exp.company_name} <span className="text-slate-400">•</span> {exp.employment_type}</p>
                                        <p className="text-xs text-slate-500 mt-1">
                                            {exp.start_date && new Date(exp.start_date).toLocaleDateString('en-US', { month: 'long', year: 'numeric' })} - {exp.end_date ? new Date(exp.end_date).toLocaleDateString('en-US', { month: 'long', year: 'numeric' }) : 'Present'}
                                            <span className="mx-2">•</span> {exp.location}
                                        </p>
                                        <div className="mt-4 text-sm text-slate-600 whitespace-pre-line">
                                            {exp.description}
                                        </div>
                                    </div>
                                </div>
                                {!readOnly && (
                                    <div className="flex gap-2">
                                        <Button variant="ghost" size="sm" className="h-8 w-8 p-0 text-slate-400 hover:text-[#FF5722]"><Edit2 size={14} /></Button>
                                    </div>
                                )}
                            </div>
                        </CardContent>
                    </Card>
                ))}
            </div>
        </div>
    );
}
