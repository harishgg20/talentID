"use client";

import { useEffect, useState } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Calendar, Clock, Share2, Facebook, Twitter, ChevronRight, BookOpen } from "lucide-react";
import { API_URL } from "@/lib/config";
import Link from 'next/link';

interface Article {
    id: number;
    title: string;
    summary: string;
    content: string; // HTML content
    image_url: string;
    source_url: string;
    category: string;
    tags: string[];
    published_at: string;
    author: string;
}

export default function ArticleClient({ id }: { id: string }) {
    const [article, setArticle] = useState<Article | null>(null);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        if (id) fetchArticle();
    }, [id]);

    const fetchArticle = async () => {
        try {
            const res = await fetch(`${API_URL}/articles/${id}`);
            if (res.ok) {
                const data = await res.json();
                // Enrich data if needed (mock content if DB content is empty)
                if (!data.content || data.content.length < 50) {
                    data.content = `
                <h2>Overview of Paid Internship</h2>
                <p>The Defence Geoinformatics Research Establishment (DGRE), a key laboratory under the Defence Research & Development Organisation (DRDO), has opened applications for its six-month Paid Internship Programme.</p>
                <br/>
                <h3>Eligibility Criteria</h3>
                <ul>
                    <li>Currently pursuing full-time B.Tech/M.Tech/M.Sc</li>
                    <li>Must have strong academic record (75% and above)</li>
                    <li>Indian Citizenship</li>
                </ul>
                <br/>
                <h3>Stipend Details</h3>
                <p>Selected candidates will receive a monthly stipend of ₹10,000 for the duration of the internship (6 months).</p>
                <br/>
                <h3>Visual Table</h3>
                <table style="width:100%; border-collapse: collapse; margin-top: 10px;">
                    <tr style="background:#f1f5f9; border: 1px solid #e2e8f0;">
                        <th style="padding:10px; text-align:left;">Field</th>
                        <th style="padding:10px; text-align:left;">Vacancies</th>
                        <th style="padding:10px; text-align:left;">Location</th>
                    </tr>
                    <tr style="border: 1px solid #e2e8f0;">
                        <td style="padding:10px;">Computer Science</td>
                        <td style="padding:10px;">05</td>
                        <td style="padding:10px;">Chandigarh</td>
                    </tr>
                </table>
             `;
                }

                setArticle({
                    ...data,
                    author: "Radhika", // Mock
                    published_at: new Date(data.published_at).toLocaleDateString('en-US', { month: 'long', day: 'numeric', year: 'numeric' })
                });
            }
        } catch (error) {
            console.error("Failed to fetch article", error);
        } finally {
            setLoading(false);
        }
    };

    if (loading) return <div className="min-h-screen flex items-center justify-center">Loading...</div>;
    if (!article) return <div className="min-h-screen flex items-center justify-center">Article not found</div>;

    return (
        <div className="min-h-screen bg-slate-50 font-sans">
            {/* 1. Orange Header with Breadcrumb & Title */}
            <div className="bg-[#FF5722] py-8 text-white">
                <div className="container max-w-7xl">
                    <div className="flex items-center gap-2 text-xs text-orange-200 mb-4">
                        <Link href="/learning/articles" className="hover:text-white">Articles</Link>
                        <ChevronRight className="h-3 w-3" />
                        <span className="text-white font-medium">{article.category}</span>
                    </div>

                    <h1 className="text-3xl md:text-4xl font-bold leading-tight mb-6 max-w-4xl">
                        {article.title}
                    </h1>

                    <div className="flex flex-wrap items-center justify-between gap-4">
                        <div className="flex items-center gap-6 text-sm">
                            <div className="flex items-center gap-2">
                                <div className="h-8 w-8 rounded-full bg-slate-200 overflow-hidden border-2 border-white">
                                    <img src={`https://ui-avatars.com/api/?name=${article.author}&background=random`} alt="Author" />
                                </div>
                                <span className="font-semibold">{article.author}</span>
                            </div>
                            <div className="flex items-center gap-1.5 opacity-90">
                                <Calendar className="h-4 w-4" /> {article.published_at}
                            </div>
                            <div className="flex items-center gap-1.5 opacity-90">
                                <Clock className="h-4 w-4" /> 8 min read
                            </div>
                        </div>

                        {/* Share Icons */}
                        <div className="flex items-center gap-2">
                            <Button size="icon" className="rounded-full bg-blue-600 hover:bg-blue-700 h-8 w-8 text-white border-none"><Facebook className="h-4 w-4" /></Button>
                            <Button size="icon" className="rounded-full bg-sky-500 hover:bg-sky-600 h-8 w-8 text-white border-none"><Twitter className="h-4 w-4" /></Button>
                            <Button size="icon" className="rounded-full bg-green-500 hover:bg-green-600 h-8 w-8 text-white border-none"><Share2 className="h-4 w-4" /></Button>
                        </div>
                    </div>
                </div>
            </div>

            <div className="container max-w-7xl py-10">
                <div className="flex flex-col lg:flex-row gap-10">

                    {/* Main Content (Left) */}
                    <div className="flex-1 min-w-0">
                        {/* Hero Image */}
                        <div className="rounded-2xl overflow-hidden shadow-sm mb-8">
                            <img
                                src={article.image_url}
                                alt={article.title}
                                className="w-full h-[400px] object-cover"
                            />
                        </div>

                        {/* Article Body */}
                        <div className="bg-white p-8 rounded-2xl shadow-sm border border-slate-100 prose prose-slate max-w-none prose-headings:font-bold prose-headings:text-slate-900 prose-p:text-slate-600 prose-li:text-slate-600 prose-a:text-[#FF5722]">
                            <div dangerouslySetInnerHTML={{ __html: article.content || article.summary }} />
                        </div>
                    </div>

                    {/* Sidebar (Right) */}
                    <div className="w-full lg:w-80 space-y-6 flex-shrink-0">

                        {/* Table of Contents Widget */}
                        <Card className="border-orange-100 bg-orange-50/50">
                            <CardContent className="p-5">
                                <h3 className="font-bold text-[#FF5722] flex items-center gap-2 mb-4">
                                    <BookOpen className="h-4 w-4" /> Table of Contents
                                </h3>
                                <ul className="space-y-3 text-sm text-slate-600">
                                    {['Overview', 'Eligibility Criteria', 'Application Process', 'Important Dates', 'Selection Procedure'].map((item, i) => (
                                        <li key={i} className="cursor-pointer hover:text-[#FF5722] hover:translate-x-1 transition-all flex items-start gap-2">
                                            <span className="mt-1.5 h-1.5 w-1.5 rounded-full bg-orange-300 flex-shrink-0"></span>
                                            {item}
                                        </li>
                                    ))}
                                </ul>
                            </CardContent>
                        </Card>

                        {/* Ad Banner */}
                        <div className="rounded-xl overflow-hidden relative group cursor-pointer bg-slate-900 text-white p-6 text-center">
                            <div className="absolute top-0 right-0 bg-[#FFCA28] text-black text-[10px] font-bold px-2 py-0.5">Ad</div>
                            <h3 className="text-xl font-bold mb-2">Free for Students</h3>
                            <p className="text-sm opacity-80 mb-4">Start with lecture notes, finish ready for tests.</p>
                            <Button className="bg-white text-black hover:bg-slate-200 w-full rounded-full">Learn More <ChevronRight className="h-4 w-4 ml-1" /></Button>
                        </div>

                        {/* Categories */}
                        <Card>
                            <CardContent className="p-5">
                                <h3 className="font-bold text-slate-800 mb-4 text-sm">Categories</h3>
                                <div className="space-y-2">
                                    {['Internship', 'Hackathon', 'Blog', 'Certification', 'Online Course', 'Jobs'].map(cat => (
                                        <div key={cat} className="flex justify-between items-center text-xs text-slate-600 cursor-pointer hover:text-[#FF5722] py-1 border-b border-dashed border-slate-100 last:border-0">
                                            <span>{cat}</span>
                                            <span className="text-slate-400">(24)</span>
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
