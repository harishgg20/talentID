
"use client";

import { useState } from "react";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import { Plus, Edit2, Trash2, GraduationCap, Calendar as CalendarIcon } from "lucide-react";
import { API_URL } from "@/lib/config";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Badge } from "@/components/ui/badge";

interface Education {
    id: number;
    institution: string;
    degree: string;
    field_of_study: string;
    education_type: string;
    board: string;
    start_date: string;
    end_date: string;
    score: string;
}

export default function EducationTab({ readOnly = false }: { readOnly?: boolean }) {
    const [educationList, setEducationList] = useState<Education[]>([]);
    const [loading, setLoading] = useState(true);
    const [isOpen, setIsOpen] = useState(false);
    const [formData, setFormData] = useState({
        institution: "",
        degree: "",
        field_of_study: "",
        education_type: "",
        board: "",
        start_date: "",
        end_date: "",
        score: ""
    });

    // Fetch Education on mount
    useState(() => {
        const fetchEducation = async () => {
            const token = localStorage.getItem('token');
            try {
                const res = await fetch(`${API_URL}/education`, {
                    headers: { Authorization: `Bearer ${token}` }
                });
                if (res.ok) {
                    const data = await res.json();
                    setEducationList(data);
                }
            } catch (error) {
                console.error(error);
            } finally {
                setLoading(false);
            }
        };
        fetchEducation();
    });

    const handleSubmit = async () => {
        const token = localStorage.getItem('token');

        try {
            const res = await fetch(`${API_URL}/education`, {
                method: "POST",
                headers: {
                    "Content-Type": "application/json",
                    Authorization: `Bearer ${token}`
                },
                body: JSON.stringify(formData)
            });

            if (res.ok) {
                const newEdu = await res.json();
                setEducationList([newEdu, ...educationList]);
                setIsOpen(false);
                setFormData({ institution: "", degree: "", field_of_study: "", education_type: "", board: "", start_date: "", end_date: "", score: "" });
            }
        } catch (error) {
            console.error(error);
        }
    };

    return (
        <div className="space-y-6">
            <div className="flex justify-between items-center">
                {!readOnly && <h3 className="text-xl font-bold text-slate-800">Education</h3>}
                {!readOnly && (
                    <Dialog open={isOpen} onOpenChange={setIsOpen}>
                        <DialogTrigger asChild>
                            <Button className="bg-[#FF5722] hover:bg-[#F4511E] text-white">
                                <Plus size={16} className="mr-2" /> Add Education
                            </Button>
                        </DialogTrigger>
                        <DialogContent className="bg-white sm:max-w-xl border border-slate-200 shadow-xl">
                            <DialogHeader>
                                <DialogTitle className="text-xl font-bold text-slate-900">Add Education</DialogTitle>
                            </DialogHeader>
                            <div className="space-y-4 py-4">
                                <div className="space-y-2">
                                    <Input
                                        placeholder="University or School Name"
                                        className="bg-white border-slate-300"
                                        value={formData.institution}
                                        onChange={(e) => setFormData({ ...formData, institution: e.target.value })}
                                    />
                                </div>

                                <div className="space-y-2">
                                    <Input
                                        placeholder="e.g. Bachelor's, Master's, Ph.D."
                                        className="bg-white border-slate-300"
                                        value={formData.degree}
                                        onChange={(e) => setFormData({ ...formData, degree: e.target.value })}
                                    />
                                </div>

                                <div className="space-y-2">
                                    <Input
                                        placeholder="e.g. Computer Science, Engineering"
                                        className="bg-white border-slate-300"
                                        value={formData.field_of_study}
                                        onChange={(e) => setFormData({ ...formData, field_of_study: e.target.value })}
                                    />
                                </div>

                                <div className="space-y-2">
                                    <Input
                                        placeholder="e.g. High School, Undergraduate"
                                        className="bg-white border-slate-300"
                                        value={formData.education_type}
                                        onChange={(e) => setFormData({ ...formData, education_type: e.target.value })}
                                    />
                                </div>

                                <div className="space-y-2">
                                    <Input
                                        placeholder="e.g. CBSE, ICSE (Optional)"
                                        className="bg-white border-slate-300"
                                        value={formData.board}
                                        onChange={(e) => setFormData({ ...formData, board: e.target.value })}
                                    />
                                </div>

                                <div className="grid grid-cols-2 gap-4">
                                    <div className="space-y-1">
                                        <Label className="text-xs text-slate-500">Start Date</Label>
                                        <Input type="date" className="bg-white border-slate-300" value={formData.start_date} onChange={(e) => setFormData({ ...formData, start_date: e.target.value })} />
                                    </div>
                                    <div className="space-y-1">
                                        <Label className="text-xs text-slate-500">End Date</Label>
                                        <Input type="date" className="bg-white border-slate-300" value={formData.end_date} onChange={(e) => setFormData({ ...formData, end_date: e.target.value })} />
                                    </div>
                                </div>

                                <div className="space-y-2">
                                    <Input
                                        placeholder="e.g. 3.8/4.0, First Class"
                                        className="bg-white border-slate-300"
                                        value={formData.score}
                                        onChange={(e) => setFormData({ ...formData, score: e.target.value })}
                                    />
                                </div>

                                <Button className="w-full bg-[#FF5722] hover:bg-[#F4511E] text-white mt-4" onClick={handleSubmit}>
                                    Save Record
                                </Button>
                            </div>
                        </DialogContent>
                    </Dialog>
                )}
            </div>

            <div className="grid gap-4">
                {educationList.map((edu) => (
                    <Card key={edu.id} className="border border-slate-200 shadow-sm hover:shadow-md transition-shadow">
                        <CardContent className="p-6">
                            <div className="flex justify-between items-start mb-2">
                                <div className="flex items-start gap-4">
                                    <div className="w-12 h-12 rounded-lg bg-blue-50 text-blue-600 flex items-center justify-center flex-shrink-0">
                                        <GraduationCap size={24} />
                                    </div>
                                    <div>
                                        <h4 className="text-lg font-bold text-slate-900">{edu.institution}</h4>
                                        <p className="text-sm font-medium text-slate-700">{edu.degree} {edu.field_of_study && `in ${edu.field_of_study}`}</p>
                                        <p className="text-xs text-slate-500 mt-1">
                                            {edu.start_date && new Date(edu.start_date).getFullYear()} - {edu.end_date ? new Date(edu.end_date).getFullYear() : 'Present'}
                                            {edu.score && <span className="ml-2 font-medium text-slate-700 mx-2">• Grade: {edu.score}</span>}
                                        </p>
                                        {edu.board && <Badge variant="outline" className="mt-2 text-[10px] text-slate-500 border-slate-200">{edu.board}</Badge>}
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
