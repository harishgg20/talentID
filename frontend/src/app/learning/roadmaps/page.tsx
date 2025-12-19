
"use client";

import { useEffect, useState } from "react";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { ArrowRight, Map, Code, Database, Globe } from "lucide-react";
import Link from "next/link";
import { API_URL } from "@/lib/config";

interface Roadmap {
    id: string;
    title: string;
    slug: string;
    description: string;
    role_summary: string;
    icon?: string;
}

export default function RoadmapsPage() {
    const [roadmaps, setRoadmaps] = useState<Roadmap[]>([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        fetchRoadmaps();
    }, []);

    const fetchRoadmaps = async () => {
        try {
            const res = await fetch(`${API_URL}/dsa/roadmaps`);
            if (res.ok) {
                const data = await res.json();
                setRoadmaps(data);
            }
        } catch (error) {
            console.error("Failed to fetch roadmaps", error);
        } finally {
            setLoading(false);
        }
    };

    const getIcon = (slug: string) => {
        if (slug.includes('data')) return <Database className="h-6 w-6 text-purple-600" />;
        if (slug.includes('frontend') || slug.includes('web')) return <Globe className="h-6 w-6 text-blue-600" />;
        return <Code className="h-6 w-6 text-green-600" />;
    };

    return (
        <div className="min-h-screen bg-slate-50 font-sans">
            <div className="bg-[#FF5722] py-12 text-white shadow-lg">
                <div className="container max-w-7xl">
                    <Badge className="bg-white/20 hover:bg-white/30 text-white border-none mb-4">Career Paths</Badge>
                    <h1 className="text-4xl font-bold mb-4">Step-by-step Guides</h1>
                    <p className="text-orange-100 max-w-2xl text-lg opacity-90">
                        Follow our expertly curated roadmaps to master a new role.
                        Includes verified resources, projects, and weekly goals.
                    </p>
                </div>
            </div>

            <div className="container max-w-7xl py-12">
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                    {roadmaps.map((roadmap) => (
                        <Card key={roadmap.id} className="group hover:shadow-xl transition-all border-slate-200 overflow-hidden">
                            <CardHeader className="bg-slate-50 border-b border-slate-100 pb-4">
                                <div className="flex justify-between items-start">
                                    <div className="h-12 w-12 bg-white rounded-xl shadow-sm flex items-center justify-center border border-slate-100 group-hover:scale-110 transition-transform">
                                        {getIcon(roadmap.slug)}
                                    </div>
                                    <Badge variant="outline" className="border-slate-200 text-slate-500">Official</Badge>
                                </div>
                            </CardHeader>
                            <CardContent className="pt-6">
                                <CardTitle className="mb-2 text-xl group-hover:text-[#FF5722] transition-colors">{roadmap.title}</CardTitle>
                                <CardDescription className="line-clamp-2 mb-6">
                                    {roadmap.description}
                                </CardDescription>

                                <Link href={`/learning/roadmaps/${roadmap.slug}`}>
                                    <Button className="w-full bg-slate-900 group-hover:bg-[#FF5722] transition-colors">
                                        View Roadmap <ArrowRight className="ml-2 h-4 w-4" />
                                    </Button>
                                </Link>
                            </CardContent>
                        </Card>
                    ))}

                    {/* Placeholder Cards for 'Soon' items if DB is empty or just for filling grid */}
                    {roadmaps.length === 0 && !loading && (
                        <div className="col-span-full text-center py-20">
                            <p className="text-slate-500">No roadmaps found. Seeding database...</p>
                        </div>
                    )}
                </div>
            </div>
        </div>
    );
}
