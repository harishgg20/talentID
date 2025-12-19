
"use client";

import { useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";
import { Loader2, Zap, Search, FileText, CheckCircle2, HelpCircle, BookOpen, Settings } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { API_URL } from "@/lib/config";

export default function AtsHackPage() {
    const [loading, setLoading] = useState(false);
    const [formData, setFormData] = useState({
        jobTitle: "",
        companyName: "",
        location: "",
        jobDescription: "",
        requirements: ""
    });
    const [result, setResult] = useState<any>(null);

    const handleAnalyze = async () => {
        if (!formData.jobDescription) return;

        setLoading(true);
        try {
            const res = await fetch(`${API_URL}/tools/ats-hack/analyze`, {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify(formData)
            });
            const data = await res.json();
            setResult(data);
        } catch (error) {
            console.error(error);
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="min-h-screen bg-slate-50 pb-20">
            {/* Header */}
            <div className="bg-[#f8f9fa] border-b border-slate-200 py-12">
                <div className="container max-w-6xl text-center">
                    <div className="w-12 h-12 bg-[#FF5722] rounded-full flex items-center justify-center mx-auto mb-4 text-white">
                        <Zap size={24} />
                    </div>
                    <h1 className="text-3xl font-bold text-slate-900 mb-2">Welcome to ATS Hack Generator</h1>
                    <p className="text-slate-500 max-w-2xl mx-auto mb-4">
                        Analyze job descriptions and get AI-powered recommendations to optimize your resume for ATS systems. Fill out the form below to get started.
                    </p>
                    <div className="flex justify-center gap-4 text-xs font-medium text-slate-400">
                        <span className="flex items-center gap-1"><CheckCircle2 size={12} className="text-green-500" /> Powered by GPT-4</span>
                        <span className="flex items-center gap-1"><CheckCircle2 size={12} className="text-green-500" /> Instant Analysis</span>
                    </div>
                </div>
            </div>

            <div className="container max-w-6xl mt-8 px-4">

                {/* Input Form */}
                <Card className="border border-slate-200 shadow-sm mb-12">
                    <CardHeader className="bg-white border-b border-slate-100 pb-4">
                        <CardTitle className="text-lg flex items-center gap-2 text-[#FF5722]">
                            <Search size={20} /> Analyze Job for ATS
                        </CardTitle>
                        <p className="text-sm text-slate-500 font-normal">Enter job details to get instant ATS optimization recommendations</p>
                    </CardHeader>
                    <CardContent className="p-8 space-y-6">
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                            <div className="space-y-2">
                                <Label htmlFor="jobTitle" className="text-xs font-semibold uppercase text-slate-500">Job Title *</Label>
                                <Input
                                    id="jobTitle"
                                    className="bg-slate-50 border-slate-200"
                                    placeholder="e.g. Software Engineer"
                                    value={formData.jobTitle}
                                    onChange={(e) => setFormData({ ...formData, jobTitle: e.target.value })}
                                />
                            </div>
                            <div className="space-y-2">
                                <Label htmlFor="companyName" className="text-xs font-semibold uppercase text-slate-500">Company Name *</Label>
                                <Input
                                    id="companyName"
                                    className="bg-slate-50 border-slate-200"
                                    placeholder="e.g. Google"
                                    value={formData.companyName}
                                    onChange={(e) => setFormData({ ...formData, companyName: e.target.value })}
                                />
                            </div>
                        </div>

                        <div className="space-y-2">
                            <Label htmlFor="location" className="text-xs font-semibold uppercase text-slate-500">Location (Optional)</Label>
                            <Input
                                id="location"
                                className="bg-slate-50 border-slate-200"
                                placeholder="e.g. San Francisco, CA"
                                value={formData.location}
                                onChange={(e) => setFormData({ ...formData, location: e.target.value })}
                            />
                        </div>

                        <div className="space-y-2">
                            <Label htmlFor="jobDescription" className="text-xs font-semibold uppercase text-slate-500">Job Description *</Label>
                            <Textarea
                                id="jobDescription"
                                className="bg-slate-50 border-slate-200 min-h-[150px]"
                                placeholder="Paste the full job description here..."
                                value={formData.jobDescription}
                                onChange={(e) => setFormData({ ...formData, jobDescription: e.target.value })}
                            />
                        </div>

                        <div className="space-y-2">
                            <Label htmlFor="requirements" className="text-xs font-semibold uppercase text-slate-500">Job Requirements (Optional)</Label>
                            <Textarea
                                id="requirements"
                                className="bg-slate-50 border-slate-200 min-h-[100px]"
                                placeholder="Paste specific requirements or qualifications..."
                                value={formData.requirements}
                                onChange={(e) => setFormData({ ...formData, requirements: e.target.value })}
                            />
                        </div>

                        <div className="bg-orange-50 rounded-lg p-3 text-xs text-orange-700 flex items-center justify-between">
                            <span>4 reviews remaining</span>
                            <span className="font-bold cursor-pointer hover:underline">Upgrade</span>
                        </div>

                        <Button
                            className="w-full h-12 text-lg bg-[#FF5722] hover:bg-[#F4511E]"
                            onClick={handleAnalyze}
                            disabled={loading || !formData.jobDescription}
                        >
                            {loading ? (
                                <><Loader2 className="mr-2 h-5 w-5 animate-spin" /> Analyzing...</>
                            ) : (
                                "Analyze For ATS"
                            )}
                        </Button>
                    </CardContent>
                </Card>

                {/* Results Section */}
                {result && (
                    <div className="mb-16 space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-500">
                        <div className="text-center">
                            <h2 className="text-3xl font-bold text-slate-900">Optimization Report</h2>
                            <p className="text-slate-500">Here is what you need to include to beat the ATS</p>
                        </div>

                        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                            {/* Keywords */}
                            <Card className="border-t-4 border-t-green-500 shadow-md">
                                <CardHeader><CardTitle className="text-lg">Power Keywords</CardTitle></CardHeader>
                                <CardContent>
                                    <div className="flex flex-wrap gap-2">
                                        {result.power_keywords.map((k: string, i: number) => (
                                            <Badge key={i} variant="secondary" className="bg-green-100 text-green-800 hover:bg-green-200">
                                                {k}
                                            </Badge>
                                        ))}
                                    </div>
                                </CardContent>
                            </Card>

                            {/* Hard Skills */}
                            <Card className="border-t-4 border-t-blue-500 shadow-md">
                                <CardHeader><CardTitle className="text-lg">Hard Skills</CardTitle></CardHeader>
                                <CardContent>
                                    <ul className="list-disc pl-5 space-y-1 text-sm text-slate-700">
                                        {result.hard_skills.map((s: string, i: number) => (
                                            <li key={i}>{s}</li>
                                        ))}
                                    </ul>
                                </CardContent>
                            </Card>

                            {/* Formatting */}
                            <Card className="border-t-4 border-t-orange-500 shadow-md">
                                <CardHeader><CardTitle className="text-lg">Formatting Tips</CardTitle></CardHeader>
                                <CardContent>
                                    <ul className="space-y-2 text-sm text-slate-700">
                                        {result.formatting_tips.map((tip: string, i: number) => (
                                            <li key={i} className="flex gap-2">
                                                <CheckCircle2 size={16} className="text-orange-500 flex-shrink-0 mt-0.5" /> {tip}
                                            </li>
                                        ))}
                                    </ul>
                                </CardContent>
                            </Card>
                        </div>
                    </div>
                )}

                {/* How It Works */}
                <div className="text-center mb-16">
                    <h2 className="text-2xl font-bold text-slate-900 mb-2">How It Works</h2>
                    <p className="text-slate-500 text-sm mb-8">Three simple steps to optimize your resume for ATS systems</p>

                    <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-4xl mx-auto">
                        {[
                            { title: "Paste Job Description", desc: "Copy and paste the job description and requirements from the job posting.", icon: FileText },
                            { title: "AI Analysis", desc: "Our AI analyzes the job posting and identifies key ATS keywords.", icon: Zap },
                            { title: "Optimize Resume", desc: "Follow the actionable recommendations to update your resume and increase your ATS score.", icon: CheckCircle2 }
                        ].map((step, i) => (
                            <div key={i} className="flex flex-col items-center">
                                <div className="w-12 h-12 bg-[#FF5722] rounded-lg text-white flex items-center justify-center mb-4 shadow-lg shadow-orange-200">
                                    <step.icon size={24} />
                                </div>
                                <h3 className="font-bold text-slate-900 mb-2">{step.title}</h3>
                                <p className="text-xs text-slate-500 leading-relaxed max-w-[200px]">{step.desc}</p>
                            </div>
                        ))}
                    </div>
                </div>

                {/* Best Practices */}
                <div className="mb-16">
                    <div className="text-center mb-10">
                        <h2 className="text-2xl font-bold text-slate-900 mb-2">Best Practices</h2>
                        <p className="text-slate-500 text-sm">Tips to maximize your ATS score and get more interviews</p>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                        <Card className="border border-slate-200 shadow-sm">
                            <CardContent className="p-8">
                                <div className="flex items-center gap-3 mb-6">
                                    <div className="w-10 h-10 rounded-lg bg-orange-100 flex items-center justify-center text-[#FF5722]">
                                        <BookOpen className="h-6 w-6" />
                                    </div>
                                    <h3 className="text-lg font-bold text-slate-900">Content Guidelines</h3>
                                </div>
                                <ul className="space-y-3">
                                    {[
                                        "Use exact keywords: Include the exact technical skills from the job listing",
                                        "Quantify achievements: Use numbers and metrics to demonstrate impact",
                                        "Match job requirements: Mirror the language and requirements",
                                        "Include certifications: List relevant certifications prominently"
                                    ].map((item, i) => (
                                        <li key={i} className="flex gap-2 text-xs text-slate-600">
                                            <CheckCircle2 size={16} className="text-[#FF5722] flex-shrink-0" />
                                            <span><strong className="text-slate-900">{item.split(':')[0]}:</strong> {item.split(':')[1]}</span>
                                        </li>
                                    ))}
                                </ul>
                            </CardContent>
                        </Card>

                        <Card className="border border-slate-200 shadow-sm">
                            <CardContent className="p-8">
                                <div className="flex items-center gap-3 mb-6">
                                    <div className="w-10 h-10 rounded-lg bg-orange-100 flex items-center justify-center text-[#FF5722]">
                                        <Settings className="h-6 w-6" />
                                    </div>
                                    <h3 className="text-lg font-bold text-slate-900">Formatting Tips</h3>
                                </div>
                                <ul className="space-y-3">
                                    {[
                                        "Use standard fonts: Stick to Arial, Calibri, or Times New Roman",
                                        "Avoid graphics: ATS can't read images, logos, or complex formatting",
                                        "Use standard headings: Work Experience, Education, Skills",
                                        "Save as .docx: Most ATS systems prefer Word format over PDF"
                                    ].map((item, i) => (
                                        <li key={i} className="flex gap-2 text-xs text-slate-600">
                                            <CheckCircle2 size={16} className="text-[#FF5722] flex-shrink-0" />
                                            <span><strong className="text-slate-900">{item.split(':')[0]}:</strong> {item.split(':')[1]}</span>
                                        </li>
                                    ))}
                                </ul>
                            </CardContent>
                        </Card>
                    </div>
                </div>

                {/* FAQ */}
                <div className="max-w-4xl mx-auto mb-16">
                    <div className="text-center mb-10">
                        <h2 className="text-2xl font-bold text-slate-900 mb-2">Frequently Asked Questions</h2>
                        <p className="text-slate-500 text-sm">Common questions about our ATS Hack Generator</p>
                    </div>

                    <div className="space-y-4">
                        {[
                            { q: "What is an ATS and why does it matter?", a: "An Applicant Tracking System (ATS) is software used by companies to screen resumes. About 75% of resumes never make it past ATS screening." },
                            { q: "How accurate is the ATS analysis?", a: "Our AI analysis identifies keywords and formatting matching real ATS systems criteria." },
                            { q: "Do I need to analyze every job I apply to?", a: "Yes, we recommend analyzing each job posting separately. Different companies use different keywords." },
                            { q: "How many analyses can I do?", a: "Analysis limits depend on your subscription plan. Plus members get unlimited analyses." }
                        ].map((faq, i) => (
                            <Card key={i} className="border border-slate-200">
                                <CardContent className="p-5 flex gap-4">
                                    <HelpCircle className="h-6 w-6 text-[#FF5722] flex-shrink-0 mt-1" />
                                    <div>
                                        <h4 className="font-bold text-slate-900 text-sm mb-1">{faq.q}</h4>
                                        <p className="text-xs text-slate-500 leading-relaxed">{faq.a}</p>
                                    </div>
                                </CardContent>
                            </Card>
                        ))}
                    </div>
                </div>

            </div>
        </div>
    );
}
