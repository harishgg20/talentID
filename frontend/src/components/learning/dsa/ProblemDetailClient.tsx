"use client";

import { useEffect, useState } from "react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { CheckCircle, ExternalLink, ArrowLeft, Code } from "lucide-react";
import { API_URL } from "@/lib/config";
import Link from 'next/link';

interface Problem {
    id: number;
    title: string;
    slug: string;
    difficulty: 'Easy' | 'Medium' | 'Hard';
    tags: string[];
    companies: string[];
    platform: string;
    url: string;
    acceptance_rate: number;
}

export default function ProblemDetailClient({ slug }: { slug: string }) {
    const [problem, setProblem] = useState<Problem | null>(null);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        if (slug) fetchProblem();
    }, [slug]);

    const fetchProblem = async () => {
        setLoading(true);
        try {
            const res = await fetch(`${API_URL}/dsa/problems/${slug}`);
            if (res.ok) {
                setProblem(await res.json());
            } else {
                // Mock fallback for demo if API fails
                setProblem({
                    id: 999,
                    title: slug.split('-').map(s => s.charAt(0).toUpperCase() + s.slice(1)).join(' '),
                    slug: slug,
                    difficulty: 'Medium',
                    tags: ['Mock', 'Demo'],
                    companies: ['Google', 'Microsoft'],
                    platform: 'LeetCode',
                    url: '#',
                    acceptance_rate: 45.5
                });
            }
        } catch (error) {
            console.error(error);
            // Mock fallback for demo if API fails
            setProblem({
                id: 999,
                title: slug.split('-').map(s => s.charAt(0).toUpperCase() + s.slice(1)).join(' '),
                slug: slug,
                difficulty: 'Medium',
                tags: ['Mock', 'Demo'],
                companies: ['Google', 'Microsoft'],
                platform: 'LeetCode',
                url: '#',
                acceptance_rate: 45.5
            });
        } finally {
            setLoading(false);
        }
    };

    const [completed, setCompleted] = useState(false);

    // Initial check for completion status could be done here if API supports it
    // For now, we handle the toggle action

    const handleToggleStatus = async () => {
        const token = localStorage.getItem('token');
        if (!token) {
            alert("Please login to track progress");
            return;
        }

        try {
            const res = await fetch(`${API_URL}/dsa/progress/toggle`, {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                    'Authorization': `Bearer ${token}`
                },
                body: JSON.stringify({ slug, status: completed ? 'Pending' : 'Completed' })
            });

            if (res.ok) {
                setCompleted(!completed);
            }
        } catch (error) {
            console.error("Failed to toggle status", error);
        }
    };

    if (loading) return <div className="p-10 text-center">Loading problem...</div>;
    if (!problem) return <div className="p-10 text-center">Problem not found.</div>;

    return (
        <div className="min-h-screen bg-slate-50 font-sans pb-20">
            {/* Header */}
            <div className="bg-white border-b border-slate-200 py-6">
                <div className="container max-w-5xl">
                    <Link href="/learning/dsa" className="text-sm text-slate-500 hover:text-[#FF5722] flex items-center gap-1 mb-4">
                        <ArrowLeft size={16} /> Back to DSA Corner
                    </Link>
                    <div className="flex justify-between items-start">
                        <div>
                            <h1 className="text-3xl font-bold text-slate-900 mb-2">{problem.title}</h1>
                            <div className="flex gap-2 mb-4">
                                <Badge className={`
                                    ${problem.difficulty === 'Easy' ? 'bg-green-100 text-green-700' : ''}
                                    ${problem.difficulty === 'Medium' ? 'bg-yellow-100 text-yellow-700' : ''}
                                    ${problem.difficulty === 'Hard' ? 'bg-red-100 text-red-700' : ''}
                                `}>
                                    {problem.difficulty}
                                </Badge>
                                {problem.tags?.map(tag => (
                                    <Badge key={tag} variant="outline" className="text-slate-600">{tag}</Badge>
                                ))}
                            </div>
                        </div>
                        <div className="flex gap-3">
                            <Button
                                variant={completed ? "default" : "outline"}
                                className={`gap-2 ${completed ? "bg-green-600 hover:bg-green-700 text-white" : ""}`}
                                onClick={handleToggleStatus}
                            >
                                <CheckCircle size={16} /> {completed ? "Completed" : "Mark Completed"}
                            </Button>
                            <Button className="bg-[#FF5722] hover:bg-[#F4511E] gap-2" asChild>
                                <a href={problem.url} target="_blank" rel="noopener noreferrer">
                                    <Code size={16} /> Solve on {problem.platform}
                                </a>
                            </Button>
                        </div>
                    </div>
                </div>
            </div>

            {/* Content */}
            <div className="container max-w-5xl mt-8 grid grid-cols-1 lg:grid-cols-3 gap-8">
                {/* Main Description */}
                <div className="lg:col-span-2 space-y-6">
                    <Card>
                        <CardHeader>
                            <CardTitle>Problem Description</CardTitle>
                        </CardHeader>
                        <CardContent className="space-y-4 text-slate-700">
                            <p>
                                <strong>Note:</strong> Since this is an aggregator, please view the full problem statement on the official platform ({problem.platform}) using the "Solve" button above.
                            </p>
                            <div className="p-4 bg-slate-50 rounded-lg border border-slate-100">
                                <h3 className="font-semibold mb-2">Acceptance Rate</h3>
                                <div className="text-2xl font-bold text-slate-900">{problem.acceptance_rate ? `${problem.acceptance_rate.toFixed(1)}%` : 'N/A'}</div>
                            </div>
                        </CardContent>
                    </Card>

                    <Card>
                        <CardHeader>
                            <CardTitle>Companies</CardTitle>
                        </CardHeader>
                        <CardContent>
                            <div className="flex flex-wrap gap-2">
                                {problem.companies?.map((company, i) => (
                                    <Badge key={i} variant="secondary" className="bg-slate-100 text-slate-700 hover:bg-slate-200">
                                        {company}
                                    </Badge>
                                ))}
                                {(!problem.companies || problem.companies.length === 0) && <span className="text-slate-500 italic">No specific company tags available.</span>}
                            </div>
                        </CardContent>
                    </Card>
                </div>

                {/* Sidebar */}
                <div className="space-y-6">
                    <Card>
                        <CardHeader>
                            <CardTitle className="text-base">Similar Problems</CardTitle>
                        </CardHeader>
                        <CardContent>
                            <p className="text-sm text-slate-500">Feature coming soon.</p>
                        </CardContent>
                    </Card>
                </div>
            </div>
        </div>
    );
}
