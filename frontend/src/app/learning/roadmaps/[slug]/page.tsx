
"use client";

import { useEffect, useState } from "react";
import { useParams } from "next/navigation";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { CheckCircle, Circle, BookOpen, Video, FileText, ExternalLink, ChevronDown, ChevronRight, Clock, Star } from "lucide-react";
import { API_URL } from "@/lib/config";

interface Resource {
    id: string;
    title: string;
    type: string;
    url: string;
    provider: string;
    is_verified?: boolean;
}

interface Topic {
    id: string;
    title: string;
    order_index: number;
}

interface Module {
    id: string;
    title: string;
    topics: Topic[];
    resources: Resource[];
}

interface RoadmapDetail {
    id: string;
    title: string;
    description: string;
    role_summary: string;
    modules: Module[];
}

export default function RoadmapDetailPage() {
    const { slug } = useParams();
    const [roadmap, setRoadmap] = useState<RoadmapDetail | null>(null);
    const [loading, setLoading] = useState(true);
    const [openModules, setOpenModules] = useState<Record<string, boolean>>({});

    useEffect(() => {
        if (slug) fetchRoadmap();
    }, [slug]);

    const fetchRoadmap = async () => {
        try {
            const res = await fetch(`${API_URL}/dsa/roadmaps/${slug}`);
            if (res.ok) {
                const data = await res.json();
                setRoadmap(data);
                // Open first module by default
                if (data.modules && data.modules.length > 0) {
                    setOpenModules({ [data.modules[0].id]: true });
                }
            }
        } catch (error) {
            console.error(error);
        } finally {
            setLoading(false);
        }
    };

    const toggleModule = (id: string) => {
        setOpenModules(prev => ({ ...prev, [id]: !prev[id] }));
    };

    if (loading) return <div className="p-10 text-center">Loading roadmap...</div>;
    if (!roadmap) return <div className="p-10 text-center">Roadmap not found</div>;

    return (
        <div className="min-h-screen bg-slate-50 font-sans pb-20">
            {/* Header */}
            <div className="bg-[#FF5722] py-12 text-white">
                <div className="container max-w-5xl">
                    <div className="flex items-center gap-2 mb-4">
                        <Badge className="bg-white/20 text-white hover:bg-white/30 border-none">Role Based</Badge>
                        <Badge className="bg-white/20 text-white hover:bg-white/30 border-none">40 Weeks</Badge>
                    </div>
                    <h1 className="text-4xl font-bold mb-4">{roadmap.title} Roadmap</h1>
                    <p className="text-orange-100 max-w-3xl text-lg leading-relaxed opacity-90">
                        {roadmap.description}
                    </p>
                </div>
            </div>

            <div className="container max-w-5xl -mt-8 grid grid-cols-1 lg:grid-cols-3 gap-8">

                {/* Main Content (Modules) */}
                <div className="lg:col-span-2 space-y-6">
                    {/* Role Summary Card */}
                    <div className="bg-white p-6 rounded-xl border border-slate-100 shadow-sm">
                        <h3 className="font-bold text-slate-800 mb-2 flex items-center gap-2">
                            <Star className="h-5 w-5 text-yellow-500 fill-yellow-500" />
                            About this Role
                        </h3>
                        <p className="text-slate-600 text-sm leading-relaxed">
                            {roadmap.role_summary}
                        </p>
                    </div>

                    <div className="space-y-4">
                        <h3 className="font-bold text-xl text-slate-800 px-1">Learning Path</h3>

                        {roadmap.modules.map((module, index) => (
                            <div key={module.id} className="bg-white rounded-xl border border-slate-200 overflow-hidden shadow-sm transition-all hover:shadow-md">
                                <div
                                    className="p-5 flex items-center justify-between cursor-pointer hover:bg-slate-50"
                                    onClick={() => toggleModule(module.id)}
                                >
                                    <div className="flex items-center gap-4">
                                        <div className={`h-8 w-8 rounded-full flex items-center justify-center text-sm font-bold ${openModules[module.id] ? 'bg-[#FF5722] text-white' : 'bg-slate-100 text-slate-500'}`}>
                                            {index + 1}
                                        </div>
                                        <h4 className="font-bold text-slate-800 text-lg">{module.title}</h4>
                                    </div>
                                    {openModules[module.id] ? <ChevronDown className="text-slate-400" /> : <ChevronRight className="text-slate-400" />}
                                </div>

                                {openModules[module.id] && (
                                    <div className="border-t border-slate-100 p-5 bg-slate-50/50">
                                        {/* Topics (Todos) */}
                                        <div className="mb-6 space-y-2">
                                            {module.topics.map((topic) => (
                                                <div key={topic.id} className="flex items-start gap-3 p-2 rounded-lg hover:bg-white transition-colors">
                                                    <Circle className="h-4 w-4 text-slate-300 mt-1" />
                                                    <span className="text-slate-700 font-medium">{topic.title}</span>
                                                </div>
                                            ))}
                                        </div>

                                        {/* Resources */}
                                        {module.resources.length > 0 && (
                                            <div>
                                                <h5 className="text-xs font-bold uppercase text-slate-400 mb-3 tracking-wider">Recommended Resources</h5>
                                                <div className="space-y-3">
                                                    {module.resources.map(resource => (
                                                        <a
                                                            key={resource.id}
                                                            href={resource.url}
                                                            target="_blank"
                                                            rel="noopener noreferrer"
                                                            className="flex items-center gap-4 p-3 bg-white border border-slate-200 rounded-lg hover:border-[#FF5722] hover:shadow-sm transition-all group"
                                                        >
                                                            <div className="h-10 w-10 bg-orange-50 rounded-lg flex items-center justify-center text-[#FF5722] group-hover:bg-[#FF5722] group-hover:text-white transition-colors">
                                                                {resource.type.includes('Course') ? <Video size={20} /> : <BookOpen size={20} />}
                                                            </div>
                                                            <div className="flex-1">
                                                                <div className="font-semibold text-slate-800 group-hover:text-[#FF5722]">{resource.title}</div>
                                                                <div className="text-xs text-slate-500 flex items-center gap-2">
                                                                    <span>{resource.provider}</span>
                                                                    {resource.is_verified && (
                                                                        <span className="flex items-center gap-1 text-green-600 bg-green-50 px-1.5 py-0.5 rounded text-[10px]">
                                                                            <CheckCircle size={10} /> Verified
                                                                        </span>
                                                                    )}
                                                                </div>
                                                            </div>
                                                            <ExternalLink size={16} className="text-slate-300 group-hover:text-[#FF5722]" />
                                                        </a>
                                                    ))}
                                                </div>
                                            </div>
                                        )}
                                    </div>
                                )}
                            </div>
                        ))}
                    </div>
                </div>

                {/* Sidebar Stats */}
                <div className="space-y-6">
                    <div className="bg-white p-6 rounded-xl border border-slate-100 shadow-sm sticky top-24">
                        <h4 className="font-bold text-slate-800 mb-4">Progress Tracker</h4>
                        <div className="space-y-4">
                            <div>
                                <div className="flex justify-between text-sm mb-1">
                                    <span className="text-slate-600">Completion</span>
                                    <span className="font-bold text-[#FF5722]">0%</span>
                                </div>
                                <div className="h-2 w-full bg-slate-100 rounded-full overflow-hidden">
                                    <div className="h-full bg-[#FF5722] w-0"></div>
                                </div>
                            </div>
                            <Button className="w-full bg-slate-900 hover:bg-slate-800">
                                Mark Current Module Complete
                            </Button>

                            <div className="pt-4 border-t border-slate-100 grid grid-cols-2 gap-4">
                                <div className="text-center">
                                    <div className="text-2xl font-bold text-slate-800">{roadmap.modules.length}</div>
                                    <div className="text-xs text-slate-500 uppercase">Modules</div>
                                </div>
                                <div className="text-center">
                                    <div className="text-2xl font-bold text-slate-800">40h</div>
                                    <div className="text-xs text-slate-500 uppercase">Est. Time</div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>

            </div>
        </div>
    );
}
