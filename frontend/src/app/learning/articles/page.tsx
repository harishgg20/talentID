"use client";

import { useEffect, useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent } from "@/components/ui/card";
import {
    Select,
    SelectContent,
    SelectItem,
    SelectTrigger,
    SelectValue,
} from "@/components/ui/select";
import { Search, ChevronRight, User, Calendar, BookOpen } from "lucide-react";
import { API_URL } from "@/lib/config";
import Image from "next/image";
import Link from "next/link";

interface Article {
    id: number;
    title: string;
    summary: string;
    image_url: string;
    source_url: string;
    category: string;
    tags: string[];
    published_at: string;
    author?: string; // Mock
}

export default function ArticlesPage() {
    const [activeTab, setActiveTab] = useState("all");
    const [articles, setArticles] = useState<Article[]>([]);
    const [loading, setLoading] = useState(true);
    const [searchTerm, setSearchTerm] = useState("");

    const categories = [
        { id: 'all', label: 'All Articles', count: '' },
        { id: 'Internship', label: 'Internships', count: '(3)' },
        { id: 'Software Engineering', label: 'Software Engineering', count: '(2)' },
        { id: 'Software Engineer', label: 'Software Engineer', count: '(1)' },
        { id: 'Remote Jobs', label: 'Remote Jobs', count: '(2)' },
        { id: 'Summer Research Intern', label: 'Summer Research Intern', count: '(1)' },
        { id: 'Fresher', label: 'Fresher', count: '(0)' },
        { id: 'Research Internship', label: 'Research Internship', count: '(0)' },
        { id: 'Government Internship', label: 'Government Internship', count: '(0)' },
        { id: 'Hackathon', label: 'Hackathons', count: '(0)' },
    ];

    useEffect(() => {
        fetchArticles();
    }, [activeTab]);

    const fetchArticles = async () => {
        setLoading(true);
        try {
            let url = `${API_URL}/articles?`;
            if (activeTab !== 'all' && activeTab !== 'Internship') url += `category=${activeTab}&`;

            const res = await fetch(url);
            let data = null;

            if (res.ok) {
                data = await res.json();
            }

            // Fallback to mock data if API fails or returns no articles (common in dev/demo)
            if (!data || !data.articles || data.articles.length === 0) {
                const mockArticles: Article[] = [
                    {
                        id: 1,
                        title: "Top 10 Internship Opportunities for 2025 Grads",
                        summary: "Explore the best internship programs at top tech giants like Google, Microsoft, and Amazon. Learn how to apply and crack the interviews.",
                        image_url: "https://images.unsplash.com/photo-1521737604893-d14cc237f11d?auto=format&fit=crop&q=80&w=800",
                        source_url: "#",
                        category: "Internship",
                        tags: ["Career", "Internships", "2025"],
                        published_at: new Date().toISOString()
                    },
                    {
                        id: 101,
                        title: "How to Ace Your Summer Internship",
                        summary: "Tips and tricks to convert your summer internship into a full-time offer (PPO). Networking, project reporting, and soft skills.",
                        image_url: "https://images.unsplash.com/photo-1522202176988-66273c2fd55f?auto=format&fit=crop&q=80&w=800",
                        source_url: "#",
                        category: "Internship",
                        tags: ["Career", "PPO", "Soft Skills"],
                        published_at: new Date(Date.now() - 86400000 * 3).toISOString()
                    },
                    {
                        id: 102,
                        title: "Resume Templates that Got Me into FAANG",
                        summary: "Download these ATS-friendly resume templates optimized for internship applications. Proven patterns for freshers.",
                        image_url: "https://images.unsplash.com/photo-1586281380349-632531db7ed4?auto=format&fit=crop&q=80&w=800",
                        source_url: "#",
                        category: "Internship",
                        tags: ["Resume", "FAANG", "Resources"],
                        published_at: new Date(Date.now() - 86400000 * 7).toISOString()
                    },
                    {
                        id: 2,
                        title: "Mastering System Design for Software Engineering Interviews",
                        summary: "A comprehensive guide to cracking system design rounds. Covers scalability, load balancing, and database sharding concepts.",
                        image_url: "https://images.unsplash.com/photo-1461749280684-dccba630e2f6?auto=format&fit=crop&q=80&w=800",
                        source_url: "#",
                        category: "Software Engineering",
                        tags: ["System Design", "Interview", "Backend"],
                        published_at: new Date(Date.now() - 86400000 * 2).toISOString()
                    },
                    {
                        id: 201,
                        title: "Clean Code Principles Every Developer Should Know",
                        summary: "SOLID principles, DRY, and KISS explained with practical examples in TypeScript and Python. Write code that your future self will love.",
                        image_url: "https://images.unsplash.com/photo-1542831371-29b0f74f9713?auto=format&fit=crop&q=80&w=800",
                        source_url: "#",
                        category: "Software Engineering",
                        tags: ["Clean Code", "Best Practices"],
                        published_at: new Date(Date.now() - 86400000 * 9).toISOString()
                    },
                    {
                        id: 3,
                        title: "Remote Work Trends: How to Land a High-Paying Remote Job",
                        summary: "Remote work is here to stay. Discover platform and tips to find specific high-paying remote software developement roles.",
                        image_url: "https://images.unsplash.com/photo-1593642632823-8f78536788c6?auto=format&fit=crop&q=80&w=800",
                        source_url: "#",
                        category: "Remote Jobs",
                        tags: ["Remote", "Career", "Tips"],
                        published_at: new Date(Date.now() - 86400000 * 5).toISOString()
                    },
                    {
                        id: 301,
                        title: "Setting Up the Perfect Home Office for Remote",
                        summary: "Ergonomics, connectivity, and tools. How to stay productive and healthy while working from home.",
                        image_url: "https://images.unsplash.com/photo-1486312338219-ce68d2c6f44d?auto=format&fit=crop&q=80&w=800",
                        source_url: "#",
                        category: "Remote Jobs",
                        tags: ["Productivity", "Home Office"],
                        published_at: new Date(Date.now() - 86400000 * 15).toISOString()
                    },
                    {
                        id: 4,
                        title: "The Ultimate Roadmap for Full Stack Development",
                        summary: "From HTML/CSS to Docker and Kubernetes. A step-by-step path to becoming a proficient Full Stack Developer in 2025.",
                        image_url: "https://images.unsplash.com/photo-1504639725590-34d0984388bd?auto=format&fit=crop&q=80&w=800",
                        source_url: "#",
                        category: "Software Engineer",
                        tags: ["Roadmap", "Full Stack", "Web Dev"],
                        published_at: new Date(Date.now() - 86400000 * 10).toISOString()
                    },
                    {
                        id: 5,
                        title: "Cracking the Google Summer of Code (GSoC) - A Student's Guide",
                        summary: "Everything you need to know about GSoC. Choosing organizations, writing proposals, and contributing to open source.",
                        image_url: "https://images.unsplash.com/photo-1522071820081-009f0129c71c?auto=format&fit=crop&q=80&w=800",
                        source_url: "#",
                        category: "Summer Research Intern",
                        tags: ["Open Source", "GSoC", "Internship"],
                        published_at: new Date(Date.now() - 86400000 * 12).toISOString()
                    }
                ];

                // Simple client-side filter for mock data
                const filtered = activeTab === 'all'
                    ? mockArticles
                    : mockArticles.filter(a => a.category === activeTab || (activeTab === 'Internship' && a.category === 'Summer Research Intern')); // Fuzzy match for demo

                setArticles(filtered.map(a => ({
                    ...a,
                    author: "TalentID Team",
                    published_at: new Date(a.published_at).toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' })
                })));
            } else {
                const enriched = data.articles.map((a: Article) => ({
                    ...a,
                    author: "Admin",
                    published_at: new Date(a.published_at).toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' })
                }));
                setArticles(enriched);
            }

        } catch (error) {
            console.error("Failed to fetch articles", error);
            // Fallback content on error same as empty (redundant but safe) or just leave empty
        } finally {
            setLoading(false);
        }
    };

    const filteredArticles = articles.filter(a =>
        a.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
        a.summary.toLowerCase().includes(searchTerm.toLowerCase())
    );

    return (
        <div className="min-h-screen bg-slate-50 font-sans">
            {/* Orange Header */}
            <div className="bg-[#FF5722] pt-8 pb-16 text-white relative">
                <div className="container max-w-7xl">
                    <div className="flex flex-col md:flex-row justify-between items-center gap-4">
                        <div>
                            <h1 className="text-3xl font-bold">Articles & Resources</h1>
                            <p className="text-orange-100 text-sm mt-1">Discover insights, tutorials, and best practices from industry experts</p>
                        </div>
                        <div className="relative w-full md:w-96">
                            <Search className="absolute left-3 top-3 h-4 w-4 text-white/70" />
                            <Input
                                placeholder="Search articles..."
                                className="pl-9 bg-white/10 text-white placeholder:text-white/70 border-white/20 shadow-sm focus-visible:ring-offset-0 focus-visible:ring-white/30"
                                value={searchTerm}
                                onChange={(e) => setSearchTerm(e.target.value)}
                            />
                        </div>
                    </div>

                    {/* Scrollable Pills at Bottom */}
                    <div className="absolute bottom-0 left-0 right-0 border-t border-white/10 bg-black/5 backdrop-blur-sm">
                        <div className="container max-w-7xl flex items-center gap-2 py-3 overflow-x-auto no-scrollbar relative">
                            {categories.map((cat) => (
                                <div
                                    key={cat.id}
                                    className={`flex-shrink-0 cursor-pointer px-5 py-1.5 rounded-full text-sm font-medium transition-all flex items-center gap-2 ${activeTab === cat.id
                                        ? "bg-white text-[#FF5722] shadow-sm"
                                        : "bg-[#FF7043]/40 text-white hover:bg-[#FF7043]/60 border border-white/10"
                                        }`}
                                    onClick={() => setActiveTab(cat.id)}
                                >
                                    {cat.label}
                                    {cat.count && (
                                        <span className={`text-[10px] opacity-80 ${activeTab === cat.id ? "text-[#FF5722]" : "text-white"}`}>
                                            {cat.count}
                                        </span>
                                    )}
                                </div>
                            ))}

                            {/* Fade/Arrow visual */}
                            <div className="sticky right-0 h-full w-12 bg-gradient-to-l from-[#FF5722] to-transparent pointer-events-none hidden md:block"></div>
                            <Button size="icon" variant="secondary" className="sticky right-0 rounded-full h-8 w-8 shadow-md bg-[#F4511E] text-white hover:bg-[#E64A19] border-none flex-shrink-0 hidden md:flex">
                                <ChevronRight className="h-4 w-4" />
                            </Button>
                        </div>
                    </div>
                </div>
            </div>

            <div className="container max-w-7xl py-8">
                <div className="flex flex-col lg:flex-row gap-8">

                    {/* Left Column: Articles List */}
                    <div className="flex-1 space-y-6">
                        {loading ? (
                            <div className="text-center py-12">Loading articles...</div>
                        ) : filteredArticles.length === 0 ? (
                            <div className="text-center py-12 text-slate-500">No articles found.</div>
                        ) : (
                            filteredArticles.map((article) => (
                                <Card key={article.id} className="overflow-hidden hover:shadow-lg transition-all border-slate-200 group">
                                    <CardContent className="p-0">
                                        <div className="flex flex-col sm:flex-row">
                                            {/* Image */}
                                            <div className="w-full sm:w-48 h-48 sm:h-auto relative bg-slate-200 flex-shrink-0">
                                                <img
                                                    src={article.image_url}
                                                    alt={article.title}
                                                    className="w-full h-full object-cover"
                                                />
                                                <Badge className="absolute top-3 left-3 bg-[#FF5722] hover:bg-[#E64A19] text-[10px] px-2 py-0.5">
                                                    {article.category}
                                                </Badge>
                                            </div>

                                            {/* Content */}
                                            <div className="p-6 flex flex-col justify-between flex-1">
                                                <div>
                                                    <h3 className="text-xl font-bold text-slate-900 group-hover:text-[#FF5722] transition-colors leading-tight mb-2">
                                                        <Link href={`/learning/articles/${article.id}`}>
                                                            {article.title}
                                                        </Link>
                                                    </h3>
                                                    <p className="text-slate-600 text-sm line-clamp-2 leading-relaxed">
                                                        {article.summary}
                                                    </p>
                                                </div>

                                                <div className="flex items-center gap-4 mt-4 pt-4 border-t border-slate-100 text-xs text-slate-500">
                                                    <div className="flex items-center gap-1.5">
                                                        <User className="h-3.5 w-3.5" />
                                                        {article.author}
                                                    </div>
                                                    <div className="flex items-center gap-1.5">
                                                        <Calendar className="h-3.5 w-3.5" />
                                                        {article.published_at}
                                                    </div>
                                                    <Link href={`/learning/articles/${article.id}`} className="ml-auto text-[#FF5722] font-semibold flex items-center gap-1 hover:underline">
                                                        Read More <ChevronRight className="h-3 w-3" />
                                                    </Link>
                                                </div>
                                            </div>
                                        </div>
                                    </CardContent>
                                </Card>
                            ))
                        )}
                    </div>

                    {/* Right Column: Widgets */}
                    <div className="w-full lg:w-80 space-y-6 flex-shrink-0">
                        {/* Ad / Promo */}
                        <div className="bg-gradient-to-br from-blue-50 to-indigo-50 border border-blue-100 rounded-xl p-5 text-center">
                            <div className="mx-auto bg-white p-3 rounded-full w-14 h-14 flex items-center justify-center shadow-sm mb-3">
                                <BookOpen className="h-6 w-6 text-blue-600" />
                            </div>
                            <h3 className="font-bold text-slate-800">Forgot your strategy?</h3>
                            <p className="text-xs text-slate-600 mt-1 mb-4">Check our updated Roadmaps for 2025.</p>
                            <Button variant="outline" className="w-full border-blue-200 text-blue-700 hover:bg-blue-50 text-xs">View Roadmaps</Button>
                        </div>

                        {/* Categories List */}
                        <Card>
                            <CardContent className="p-5">
                                <h3 className="font-bold text-slate-800 mb-4 text-sm">Categories</h3>
                                <div className="space-y-2">
                                    {categories.slice(1).map(cat => (
                                        <div
                                            key={cat.id}
                                            className="flex justify-between items-center text-xs text-slate-600 cursor-pointer hover:text-[#FF5722] p-2 hover:bg-orange-50 rounded transition-colors"
                                            onClick={() => setActiveTab(cat.id)}
                                        >
                                            <span>{cat.label}</span>
                                            <span className="bg-slate-100 text-slate-500 px-1.5 py-0.5 rounded text-[10px]">{cat.count || '(24)'}</span>
                                        </div>
                                    ))}
                                </div>
                            </CardContent>
                        </Card>
                    </div>
                </div>
            </div>
        </div>
    );
}
