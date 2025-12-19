
"use client";

import { useState } from "react";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import { Plus, Edit2, Trash2 } from "lucide-react";
import { API_URL } from "@/lib/config";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Badge } from "@/components/ui/badge";
import { Textarea } from "@/components/ui/textarea";

interface SkillCategory {
    id: number;
    category: string;
    skills: string[];
}

export default function SkillsTab({ readOnly = false }: { readOnly?: boolean }) {
    const [skillCategories, setSkillCategories] = useState<SkillCategory[]>([]);
    const [loading, setLoading] = useState(true);
    const [isOpen, setIsOpen] = useState(false);
    const [formData, setFormData] = useState({
        category: "",
        skills: ""
    });

    // Fetch Skills on mount
    useState(() => {
        const fetchSkills = async () => {
            const token = localStorage.getItem('token');
            try {
                const res = await fetch(`${API_URL}/skills`, {
                    headers: { Authorization: `Bearer ${token}` }
                });
                if (res.ok) {
                    const data = await res.json();
                    setSkillCategories(data);
                }
            } catch (error) {
                console.error(error);
            } finally {
                setLoading(false);
            }
        };
        fetchSkills();
    });

    const handleSubmit = async () => {
        const token = localStorage.getItem('token');

        // Convert comma-separated string to array
        const skillsArray = formData.skills.split(',').map(s => s.trim()).filter(s => s.length > 0);

        try {
            const res = await fetch(`${API_URL}/skills`, {
                method: "POST",
                headers: {
                    "Content-Type": "application/json",
                    Authorization: `Bearer ${token}`
                },
                body: JSON.stringify({
                    category: formData.category,
                    skills: skillsArray
                })
            });

            if (res.ok) {
                const newSkill = await res.json();
                setSkillCategories([newSkill, ...skillCategories]);
                setIsOpen(false);
                setFormData({ category: "", skills: "" });
            }
        } catch (error) {
            console.error(error);
        }
    };

    return (
        <div className="space-y-6">
            <div className="flex justify-between items-center">
                {!readOnly && <h3 className="text-xl font-bold text-slate-800">Skills</h3>}
                {!readOnly && (
                    <Dialog open={isOpen} onOpenChange={setIsOpen}>
                        <DialogTrigger asChild>
                            <Button className="bg-[#FF5722] hover:bg-[#F4511E] text-white">
                                <Plus size={16} className="mr-2" /> Add Skill
                            </Button>
                        </DialogTrigger>
                        <DialogContent className="bg-white sm:max-w-xl border border-slate-200 shadow-xl">
                            <DialogHeader>
                                <DialogTitle className="text-xl font-bold text-slate-900">Add Skill</DialogTitle>
                            </DialogHeader>
                            <div className="space-y-4 py-4">
                                <div className="space-y-2">
                                    <Select value={formData.category} onValueChange={(val) => setFormData({ ...formData, category: val })}>
                                        <SelectTrigger className="bg-white border-slate-300">
                                            <SelectValue placeholder="Select a skill type" />
                                        </SelectTrigger>
                                        <SelectContent>
                                            <SelectItem value="Technical Skills">Technical Skills</SelectItem>
                                            <SelectItem value="Soft Skills">Soft Skills</SelectItem>
                                            <SelectItem value="Tools & Technologies">Tools & Technologies</SelectItem>
                                            <SelectItem value="Languages">Languages</SelectItem>
                                            <SelectItem value="Other">Other</SelectItem>
                                        </SelectContent>
                                    </Select>
                                </div>

                                <div className="space-y-2">
                                    <Textarea
                                        placeholder="e.g. JavaScript, Python, React (comma separated)"
                                        className="bg-white border-slate-300 min-h-[100px]"
                                        value={formData.skills}
                                        onChange={(e) => setFormData({ ...formData, skills: e.target.value })}
                                    />
                                </div>

                                <Button className="w-full bg-[#FF5722] hover:bg-[#F4511E] text-white mt-4" onClick={handleSubmit}>
                                    Save Skills
                                </Button>
                            </div>
                        </DialogContent>
                    </Dialog>
                )}
            </div>

            <div className="grid gap-4">
                {skillCategories.map((skillCat) => (
                    <Card key={skillCat.id} className="border border-slate-200 shadow-sm hover:shadow-md transition-shadow">
                        <CardContent className="p-6">
                            <div className="flex justify-between items-start mb-4">
                                <h4 className="text-lg font-bold text-slate-900">{skillCat.category}</h4>
                                {!readOnly && (
                                    <div className="flex gap-2">
                                        <Button variant="ghost" size="sm" className="h-8 w-8 p-0 text-slate-400 hover:text-[#FF5722]"><Edit2 size={14} /></Button>
                                        <Button variant="ghost" size="sm" className="h-8 w-8 p-0 text-slate-400 hover:text-red-500"><Trash2 size={14} /></Button>
                                    </div>
                                )}
                            </div>

                            <div className="flex flex-wrap gap-2">
                                {skillCat.skills.map((skill, index) => (
                                    <span key={index} className="text-sm text-slate-700">
                                        {skill}{index < skillCat.skills.length - 1 ? ", " : ""}
                                    </span>
                                ))}
                            </div>
                        </CardContent>
                    </Card>
                ))}
            </div>
        </div>
    );
}
