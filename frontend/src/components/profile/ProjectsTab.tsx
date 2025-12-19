
"use client";

import { useState } from "react";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { Badge } from "@/components/ui/badge";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import { Plus, Edit2, Trash2, ExternalLink, Github, Calendar as CalendarIcon } from "lucide-react";
import { API_URL } from "@/lib/config";

interface Project {
    id: number;
    title: string;
    description: string;
    tags: string[];
    start_date: string;
    end_date: string;
    link: string;
    github_link: string;
}

export default function ProjectsTab({ readOnly = false }: { readOnly?: boolean }) {
    const [projects, setProjects] = useState<Project[]>([]);
    const [loading, setLoading] = useState(true);
    const [isOpen, setIsOpen] = useState(false);
    const [formData, setFormData] = useState({
        title: "",
        description: "",
        tags: "",
        start_date: "",
        end_date: "",
        link: "",
        github_link: ""
    });

    // Fetch Projects on mount
    useState(() => {
        const fetchProjects = async () => {
            const token = localStorage.getItem('token');
            try {
                const res = await fetch(`${API_URL}/projects`, {
                    headers: { Authorization: `Bearer ${token}` }
                });
                if (res.ok) {
                    const data = await res.json();
                    setProjects(data);
                }
            } catch (error) {
                console.error(error);
            } finally {
                setLoading(false);
            }
        };
        fetchProjects();
    });

    const handleSubmit = async () => {
        const token = localStorage.getItem('token');
        const tagsArray = formData.tags.split(',').map(t => t.trim()).filter(t => t);

        try {
            const res = await fetch(`${API_URL}/projects`, {
                method: "POST",
                headers: {
                    "Content-Type": "application/json",
                    Authorization: `Bearer ${token}`
                },
                body: JSON.stringify({ ...formData, tags: tagsArray })
            });

            if (res.ok) {
                const newProject = await res.json();
                setProjects([newProject, ...projects]);
                setIsOpen(false);
                setFormData({ title: "", description: "", tags: "", start_date: "", end_date: "", link: "", github_link: "" });
            }
        } catch (error) {
            console.error(error);
        }
    };

    return (
        <div className="space-y-6">
            <div className="flex justify-between items-center">
                {!readOnly && <h3 className="text-xl font-bold text-slate-800">Projects</h3>}
                {!readOnly && (
                    <Dialog open={isOpen} onOpenChange={setIsOpen}>
                        <DialogTrigger asChild>
                            <Button className="bg-[#FF5722] hover:bg-[#F4511E] text-white">
                                <Plus size={16} className="mr-2" /> Add Project
                            </Button>
                        </DialogTrigger>
                        <DialogContent className="bg-white sm:max-w-xl border border-slate-200 shadow-xl">
                            <DialogHeader>
                                <DialogTitle className="text-xl font-bold text-slate-900">Add Project</DialogTitle>
                            </DialogHeader>
                            <div className="space-y-4 py-4">
                                <Input
                                    placeholder="Project Title"
                                    className="bg-white border-slate-300"
                                    value={formData.title}
                                    onChange={(e) => setFormData({ ...formData, title: e.target.value })}
                                />
                                <Textarea
                                    placeholder="Project Description"
                                    className="bg-white border-slate-300 min-h-[100px]"
                                    value={formData.description}
                                    onChange={(e) => setFormData({ ...formData, description: e.target.value })}
                                />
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
                                <Input
                                    placeholder="Tags (e.g. React, Node.js, MongoDB)"
                                    className="bg-white border-slate-300"
                                    value={formData.tags}
                                    onChange={(e) => setFormData({ ...formData, tags: e.target.value })}
                                />
                                <Input
                                    placeholder="Project URL (https://...)"
                                    className="bg-white border-slate-300"
                                    value={formData.link}
                                    onChange={(e) => setFormData({ ...formData, link: e.target.value })}
                                />
                                <Input
                                    placeholder="GitHub URL (https://github.com/...)"
                                    className="bg-white border-slate-300"
                                    value={formData.github_link}
                                    onChange={(e) => setFormData({ ...formData, github_link: e.target.value })}
                                />
                                <Button className="w-full bg-[#FF5722] hover:bg-[#F4511E] text-white mt-4" onClick={handleSubmit}>
                                    Save Project
                                </Button>
                            </div>
                        </DialogContent>
                    </Dialog>
                )}
            </div>

            <div className="grid gap-4">
                {projects.map((project) => (
                    <Card key={project.id} className="border border-slate-200 shadow-sm hover:shadow-md transition-shadow">
                        <CardContent className="p-6">
                            <div className="flex justify-between items-start mb-2">
                                <h4 className="text-lg font-bold text-slate-900 group-hover:text-[#FF5722] transition-colors">{project.title}</h4>
                                {!readOnly && (
                                    <div className="flex gap-2">
                                        <Button variant="ghost" size="sm" className="h-8 w-8 p-0 text-slate-400 hover:text-[#FF5722]"><Edit2 size={14} /></Button>
                                    </div>
                                )}
                            </div>

                            <p className="text-sm text-slate-600 mb-4 line-clamp-2">{project.description}</p>

                            <div className="flex flex-wrap gap-2 mb-4">
                                {project.tags && project.tags.map(tag => (
                                    <Badge key={tag} variant="secondary" className="bg-slate-100 text-slate-600 font-normal hover:bg-slate-200">
                                        {tag}
                                    </Badge>
                                ))}
                            </div>

                            <div className="flex items-center justify-between text-xs text-slate-500 pt-4 border-t border-slate-100">
                                <div className="flex items-center gap-4">
                                    <span className="flex items-center gap-1">
                                        {project.start_date && new Date(project.start_date).toLocaleDateString()} - {project.end_date && new Date(project.end_date).toLocaleDateString()}
                                    </span>
                                </div>
                                <div className="flex gap-4">
                                    {project.link && (
                                        <a href={project.link} target="_blank" className="flex items-center gap-1 text-[#FF5722] hover:underline">
                                            <ExternalLink size={12} /> View Project
                                        </a>
                                    )}
                                    {project.github_link && (
                                        <a href={project.github_link} target="_blank" className="flex items-center gap-1 text-slate-700 hover:text-black">
                                            <Github size={12} /> GitHub
                                        </a>
                                    )}
                                </div>
                            </div>
                        </CardContent>
                    </Card>
                ))}
            </div>
        </div>
    );
}
