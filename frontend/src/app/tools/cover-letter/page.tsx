
"use client";

import { useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Loader2, Copy, Download, Sparkles, PenTool, BookOpen, Palette, CheckCircle2, HelpCircle } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { API_URL } from "@/lib/config";

export default function CoverLetterPage() {
    const [loading, setLoading] = useState(false);
    const [formData, setFormData] = useState({
        jobTitle: "",
        companyName: "",
        description: "",
        tone: "Professional"
    });
    const [result, setResult] = useState<string>("");

    const handleGenerate = async () => {
        if (!formData.jobTitle || !formData.companyName) return;

        setLoading(true);
        try {
            const res = await fetch(`${API_URL}/tools/cover-letter/generate`, { // Updated to use API_URL and correct path prefix if needed, usually just /api/... but relying on API_URL const
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify(formData)
            });
            const data = await res.json();
            if (data.coverLetter) {
                setResult(data.coverLetter);
            }
        } catch (error) {
            console.error(error);
        } finally {
            setLoading(false);
        }
    };

    const copyToClipboard = () => {
        navigator.clipboard.writeText(result);
    };

    return (
        <div className="min-h-screen bg-slate-50 pb-20">
            {/* Header */}
            <div className="bg-[#FF5722] text-white py-16 relative overflow-hidden">
                <div className="container max-w-6xl relative z-10 text-center">
                    <Badge className="bg-white/20 hover:bg-white/30 text-white mb-4">Powered by Gemini AI</Badge>
                    <h1 className="text-4xl md:text-5xl font-bold mb-4">
                        AI Cover Letter <span className="text-yellow-300">Generator</span>
                    </h1>
                    <p className="text-lg text-orange-100 max-w-2xl mx-auto">
                        Create a personalized, professional cover letter in seconds. Just enter the job details and let AI do the writing.
                    </p>
                </div>
            </div>

            <div className="container max-w-6xl -mt-10 px-4 relative z-20">
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">

                    {/* Input Form */}
                    <Card className="border-none shadow-xl h-fit">
                        <CardHeader className="bg-white border-b border-slate-100 pb-4">
                            <CardTitle className="flex items-center gap-2 text-[#FF5722]">
                                <PenTool size={24} /> Job Details
                            </CardTitle>
                        </CardHeader>
                        <CardContent className="p-6 space-y-5">
                            <div className="space-y-2">
                                <Label htmlFor="jobTitle">Job Title <span className="text-red-500">*</span></Label>
                                <Input
                                    id="jobTitle"
                                    placeholder="e.g. Frontend Developer"
                                    value={formData.jobTitle}
                                    onChange={(e) => setFormData({ ...formData, jobTitle: e.target.value })}
                                />
                            </div>

                            <div className="space-y-2">
                                <Label htmlFor="companyName">Company Name <span className="text-red-500">*</span></Label>
                                <Input
                                    id="companyName"
                                    placeholder="e.g. Google"
                                    value={formData.companyName}
                                    onChange={(e) => setFormData({ ...formData, companyName: e.target.value })}
                                />
                            </div>

                            <div className="space-y-2">
                                <Label htmlFor="tone">Tone</Label>
                                <Select
                                    value={formData.tone}
                                    onValueChange={(val) => setFormData({ ...formData, tone: val })}
                                >
                                    <SelectTrigger>
                                        <SelectValue placeholder="Select tone" />
                                    </SelectTrigger>
                                    <SelectContent>
                                        <SelectItem value="Professional">Professional</SelectItem>
                                        <SelectItem value="Enthusiastic">Enthusiastic</SelectItem>
                                        <SelectItem value="Creative">Creative</SelectItem>
                                        <SelectItem value="Formal">Formal</SelectItem>
                                    </SelectContent>
                                </Select>
                            </div>

                            <div className="space-y-2">
                                <Label htmlFor="description">Job Description (Optional)</Label>
                                <Textarea
                                    id="description"
                                    placeholder="Paste key responsibilities or requirements here for better personalization..."
                                    className="min-h-[120px]"
                                    value={formData.description}
                                    onChange={(e) => setFormData({ ...formData, description: e.target.value })}
                                />
                            </div>

                            <Button
                                className="w-full h-12 text-lg bg-[#FF5722] hover:bg-[#F4511E]"
                                onClick={handleGenerate}
                                disabled={loading || !formData.jobTitle || !formData.companyName}
                            >
                                {loading ? (
                                    <><Loader2 className="mr-2 h-5 w-5 animate-spin" /> Generating...</>
                                ) : (
                                    <><Sparkles className="mr-2 h-5 w-5" /> Generate Cover Letter</>
                                )}
                            </Button>
                        </CardContent>
                    </Card>

                    {/* Output Section */}
                    <div className="space-y-6">
                        <Card className="border-none shadow-xl h-full flex flex-col">
                            <CardHeader className="bg-slate-900 text-white border-b border-white/10 pb-4 flex flex-row items-center justify-between">
                                <CardTitle className="text-xl">Your Cover Letter</CardTitle>
                                <div className="flex gap-2">
                                    <Button size="sm" variant="outline" className="text-slate-900 border-white/20 hover:bg-white/10 hover:text-white" onClick={copyToClipboard} disabled={!result}>
                                        <Copy className="h-4 w-4 mr-2" /> Copy
                                    </Button>
                                    <Button size="sm" variant="outline" className="text-slate-900 border-white/20 hover:bg-white/10 hover:text-white" disabled={!result}>
                                        <Download className="h-4 w-4 mr-2" /> Save PDF
                                    </Button>
                                </div>
                            </CardHeader>
                            <CardContent className="p-6 flex-grow flex flex-col">
                                {result ? (
                                    <Textarea
                                        className="flex-grow min-h-[500px] font-serif text-lg leading-relaxed p-6 border-slate-200 resize-none focus:ring-0"
                                        value={result}
                                        onChange={(e) => setResult(e.target.value)}
                                    />
                                ) : (
                                    <div className="flex-grow flex flex-col items-center justify-center text-slate-400 min-h-[400px] border-2 border-dashed border-slate-200 rounded-lg">
                                        <Sparkles className="h-12 w-12 mb-4 text-slate-300" />
                                        <p>Enter details and click generate to see the magic.</p>
                                    </div>
                                )}
                            </CardContent>
                        </Card>
                    </div>

                </div>

                {/* Best Practices Section */}
                <div className="mt-24 mb-16">
                    <div className="text-center mb-10">
                        <h2 className="text-3xl font-bold text-slate-900 mb-2">Best Practices</h2>
                        <p className="text-slate-500">Tips to maximize the impact of your AI-generated cover letters</p>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                        <Card className="border border-slate-200 shadow-sm hover:shadow-md transition-shadow">
                            <CardContent className="p-8">
                                <div className="flex items-center gap-3 mb-6">
                                    <div className="w-10 h-10 rounded-lg bg-orange-100 flex items-center justify-center text-[#FF5722]">
                                        <BookOpen className="h-6 w-6" />
                                    </div>
                                    <h3 className="text-xl font-bold text-slate-900">Content Guidelines</h3>
                                </div>
                                <ul className="space-y-4">
                                    {[
                                        "Tailor each letter: Customize for each specific job application",
                                        "Use specific examples: Include measurable achievements and results",
                                        "Show company knowledge: Reference specific company details",
                                        "Include keywords: Match terminology from the job description"
                                    ].map((item, i) => (
                                        <li key={i} className="flex gap-3 text-sm text-slate-600">
                                            <CheckCircle2 className="h-5 w-5 text-[#FF5722] flex-shrink-0" />
                                            <span>
                                                <strong className="text-slate-900">{item.split(':')[0]}:</strong>
                                                {item.split(':')[1]}
                                            </span>
                                        </li>
                                    ))}
                                </ul>
                            </CardContent>
                        </Card>

                        <Card className="border border-slate-200 shadow-sm hover:shadow-md transition-shadow">
                            <CardContent className="p-8">
                                <div className="flex items-center gap-3 mb-6">
                                    <div className="w-10 h-10 rounded-lg bg-orange-100 flex items-center justify-center text-[#FF5722]">
                                        <Palette className="h-6 w-6" />
                                    </div>
                                    <h3 className="text-xl font-bold text-slate-900">Formatting Standards</h3>
                                </div>
                                <ul className="space-y-4">
                                    {[
                                        "Length: Keep between 250-400 words maximum",
                                        "Typography: Use professional fonts like Arial or Calibri",
                                        "Structure: Maintain clear paragraphs with proper spacing",
                                        "Review: Proofread for grammar and spelling errors"
                                    ].map((item, i) => (
                                        <li key={i} className="flex gap-3 text-sm text-slate-600">
                                            <CheckCircle2 className="h-5 w-5 text-[#FF5722] flex-shrink-0" />
                                            <span>
                                                <strong className="text-slate-900">{item.split(':')[0]}:</strong>
                                                {item.split(':')[1]}
                                            </span>
                                        </li>
                                    ))}
                                </ul>
                            </CardContent>
                        </Card>
                    </div>
                </div>

                {/* FAQ Section */}
                <div className="max-w-4xl mx-auto mb-16">
                    <div className="text-center mb-10">
                        <h2 className="text-3xl font-bold text-slate-900 mb-2">Frequently Asked Questions</h2>
                        <p className="text-slate-500">Common questions about our AI cover letter generator</p>
                    </div>

                    <div className="space-y-4">
                        {[
                            {
                                q: "How accurate are the AI-generated cover letters?",
                                a: "Our Gemini-powered system creates professional, personalized cover letters that match industry standards. We recommend a brief review to ensure it aligns with your voice and experience."
                            },
                            {
                                q: "Can I edit the generated cover letters?",
                                a: "Yes. All generated cover letters can be edited directly in the interface before downloading. Changes are automatically saved to your history."
                            },
                            {
                                q: "How does the job integration feature work?",
                                a: "When browsing job listings on our platform, click the generate button to automatically populate job details. This eliminates manual data entry."
                            },
                            {
                                q: "What makes these cover letters ATS-optimized?",
                                a: "Our AI uses clean formatting, relevant keywords, and proper document structure that passes through Applicant Tracking Systems effectively."
                            }
                        ].map((faq, i) => (
                            <Card key={i} className="border border-slate-200 overflow-hidden">
                                <CardContent className="p-6 flex gap-4">
                                    <div className="flex-shrink-0 mt-1">
                                        <HelpCircle className="h-6 w-6 text-[#FF5722]" />
                                    </div>
                                    <div>
                                        <h4 className="font-bold text-slate-900 mb-2">{faq.q}</h4>
                                        <p className="text-sm text-slate-600 leading-relaxed">{faq.a}</p>
                                    </div>
                                </CardContent>
                            </Card>
                        ))}

                        <Card className="border border-slate-200 overflow-hidden">
                            <CardContent className="p-6 flex gap-4">
                                <div className="flex-shrink-0 mt-1">
                                    <HelpCircle className="h-6 w-6 text-[#FF5722]" />
                                </div>
                                <div>
                                    <h4 className="font-bold text-slate-900 mb-2">How many cover letters can I generate?</h4>
                                    <p className="text-sm text-slate-600 leading-relaxed mb-2">We offer flexible plans based on your needs:</p>
                                    <div className="flex items-center gap-2 text-xs font-semibold text-[#FF5722] bg-orange-50 w-fit px-2 py-1 rounded">
                                        <Sparkles className="h-3 w-3" /> TalentID Plus+ Membership: 100 cover letters per month
                                    </div>
                                </div>
                            </CardContent>
                        </Card>
                    </div>
                </div>

            </div>
        </div>
    );
}
