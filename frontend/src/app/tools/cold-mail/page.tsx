
"use client";

import { useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Loader2, Mail, Copy, Send, Zap, Smartphone, CheckCircle2, LayoutTemplate, BookOpen, Clock, HelpCircle } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { API_URL } from "@/lib/config";

export default function ColdMailPage() {
    const [loading, setLoading] = useState(false);
    const [formData, setFormData] = useState({
        recipientName: "",
        recipientRole: "",
        companyName: "",
        senderName: "",
        senderRole: "",
        purpose: "",
        context: "",
        callToAction: ""
    });
    const [result, setResult] = useState<{ subject: string, body: string } | null>(null);

    const handleGenerate = async () => {
        if (!formData.recipientName || !formData.companyName || !formData.purpose) return;

        setLoading(true);
        try {
            const res = await fetch(`${API_URL}/tools/cold-mail/generate`, {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify(formData)
            });
            const data = await res.json();
            if (data.subject && data.body) {
                setResult(data);
            }
        } catch (error) {
            console.error(error);
        } finally {
            setLoading(false);
        }
    };

    const copyToClipboard = () => {
        if (!result) return;
        const fullText = `Subject: ${result.subject}\n\n${result.body}`;
        navigator.clipboard.writeText(fullText);
    };

    return (
        <div className="min-h-screen bg-slate-50 pb-20">
            {/* Header */}
            <div className="bg-[#f8f9fa] border-b border-slate-200 py-12">
                <div className="container max-w-6xl text-center">
                    <div className="w-12 h-12 bg-white border border-slate-200 rounded-full flex items-center justify-center mx-auto mb-4 text-[#FF5722] shadow-sm">
                        <Mail size={24} />
                    </div>
                    <h1 className="text-3xl font-bold text-slate-900 mb-2">Welcome to Cold Mail Generator</h1>
                    <p className="text-slate-500 max-w-2xl mx-auto mb-4">
                        Create professional, personalized cold emails in seconds using AI. Fill out the form below to get started.
                    </p>
                    <div className="flex justify-center gap-4 text-xs font-medium text-slate-400">
                        <span className="flex items-center gap-1"><CheckCircle2 size={12} className="text-green-500" /> Powered by GPT-4</span>
                        <span className="flex items-center gap-1"><CheckCircle2 size={12} className="text-green-500" /> High Response Rate</span>
                    </div>
                </div>
            </div>

            <div className="container max-w-6xl mt-8 px-4">

                {/* Input Form */}
                <Card className="border border-slate-200 shadow-sm mb-12">
                    <CardHeader className="bg-white border-b border-slate-100 pb-4">
                        <CardTitle className="text-lg flex items-center gap-2 text-[#FF5722]">
                            <LayoutTemplate size={20} /> Create Cold Mail
                        </CardTitle>
                        <p className="text-sm text-slate-500 font-normal">Fill out the form below to generate a personalized cold mail.</p>
                    </CardHeader>
                    <CardContent className="p-8 space-y-6">

                        {/* Recipient Details */}
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                            <div className="space-y-2">
                                <Label htmlFor="recipientName" className="text-xs font-semibold text-slate-500">Recipient Name *</Label>
                                <Input
                                    id="recipientName"
                                    placeholder="John Doe"
                                    value={formData.recipientName}
                                    onChange={(e) => setFormData({ ...formData, recipientName: e.target.value })}
                                    className="bg-slate-50 border-slate-200"
                                />
                            </div>
                            <div className="space-y-2">
                                <Label htmlFor="companyName" className="text-xs font-semibold text-slate-500">Company Name *</Label>
                                <Input
                                    id="companyName"
                                    placeholder="Google"
                                    value={formData.companyName}
                                    onChange={(e) => setFormData({ ...formData, companyName: e.target.value })}
                                    className="bg-slate-50 border-slate-200"
                                />
                            </div>
                        </div>

                        <div className="space-y-2">
                            <Label htmlFor="recipientRole" className="text-xs font-semibold text-slate-500">Recipient Role (Optional)</Label>
                            <Input
                                id="recipientRole"
                                placeholder="e.g. Hiring Manager, CTO, Founder"
                                value={formData.recipientRole}
                                onChange={(e) => setFormData({ ...formData, recipientRole: e.target.value })}
                                className="bg-slate-50 border-slate-200"
                            />
                        </div>

                        {/* Sender Details */}
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                            <div className="space-y-2">
                                <Label htmlFor="senderName" className="text-xs font-semibold text-slate-500">Your Name *</Label>
                                <Input
                                    id="senderName"
                                    placeholder="Sarah Louise"
                                    value={formData.senderName}
                                    onChange={(e) => setFormData({ ...formData, senderName: e.target.value })}
                                    className="bg-slate-50 border-slate-200"
                                />
                            </div>
                            <div className="space-y-2">
                                <Label htmlFor="senderRole" className="text-xs font-semibold text-slate-500">Your Role (Optional)</Label>
                                <Input
                                    id="senderRole"
                                    placeholder="e.g. Software Engineer / Product Manager"
                                    value={formData.senderRole}
                                    onChange={(e) => setFormData({ ...formData, senderRole: e.target.value })}
                                    className="bg-slate-50 border-slate-200"
                                />
                            </div>
                        </div>

                        {/* Context */}
                        <div className="space-y-2">
                            <Label htmlFor="purpose" className="text-xs font-semibold text-slate-500">Purpose *</Label>
                            <Select value={formData.purpose} onValueChange={(val) => setFormData({ ...formData, purpose: val })}>
                                <SelectTrigger className="bg-slate-50 border-slate-200">
                                    <SelectValue placeholder="Select purpose" />
                                </SelectTrigger>
                                <SelectContent>
                                    <SelectItem value="Job Application">Job Application</SelectItem>
                                    <SelectItem value="Networking">Networking / Coffee Chat</SelectItem>
                                    <SelectItem value="Sales Pitch">Sales Pitch</SelectItem>
                                    <SelectItem value="Mentorship">Seeking Mentorship</SelectItem>
                                </SelectContent>
                            </Select>
                        </div>

                        <div className="space-y-2">
                            <Label htmlFor="context" className="text-xs font-semibold text-slate-500">Context / Background (Optional)</Label>
                            <Textarea
                                id="context"
                                className="bg-slate-50 border-slate-200 min-h-[100px]"
                                placeholder="Provide any relevant context, background, or specific details..."
                                value={formData.context}
                                onChange={(e) => setFormData({ ...formData, context: e.target.value })}
                            />
                        </div>

                        <div className="space-y-2">
                            <Label htmlFor="callToAction" className="text-xs font-semibold text-slate-500">Call To Action (Optional)</Label>
                            <Input
                                id="callToAction"
                                className="bg-slate-50 border-slate-200"
                                placeholder="Timeslot (e.g. 15 min call)"
                                value={formData.callToAction}
                                onChange={(e) => setFormData({ ...formData, callToAction: e.target.value })}
                            />
                        </div>

                        <Button
                            className="w-full h-12 text-lg bg-[#FF5722] hover:bg-[#F4511E] shadow-lg shadow-orange-100/50"
                            onClick={handleGenerate}
                            disabled={loading || !formData.recipientName || !formData.companyName}
                        >
                            {loading ? (
                                <><Loader2 className="mr-2 h-5 w-5 animate-spin" /> Generating...</>
                            ) : (
                                <><Zap className="mr-2 h-5 w-5" /> Generate Cold Mail</>
                            )}
                        </Button>
                    </CardContent>
                </Card>

                {/* Results Section */}
                {result && (
                    <div className="mb-16 space-y-6 animate-in fade-in slide-in-from-bottom-4 duration-500">
                        <div className="bg-white rounded-xl shadow-lg border border-slate-200 overflow-hidden">
                            <div className="bg-slate-900 px-6 py-4 flex items-center justify-between">
                                <div className="text-white font-medium">Generated Email</div>
                                <Button size="sm" variant="ghost" className="text-white hover:bg-white/10" onClick={copyToClipboard}>
                                    <Copy className="h-4 w-4 mr-2" /> Copy to Clipboard
                                </Button>
                            </div>
                            <div className="p-8">
                                <div className="mb-4">
                                    <span className="text-sm font-bold text-slate-500 uppercase tracking-wide">Subject Line:</span>
                                    <p className="text-lg font-bold text-slate-900 mt-1 pb-4 border-b border-slate-100">{result.subject}</p>
                                </div>
                                <div>
                                    <span className="text-sm font-bold text-slate-500 uppercase tracking-wide">Body:</span>
                                    <Textarea
                                        className="mt-2 min-h-[300px] text-base leading-relaxed border-0 focus:ring-0 p-0 resize-none font-serif text-slate-800"
                                        value={result.body}
                                        onChange={(e) => setResult({ ...result, body: e.target.value })}
                                    />
                                </div>
                            </div>
                        </div>
                    </div>
                )}

                {/* How It Works */}
                <div className="text-center mb-16">
                    <h2 className="text-2xl font-bold text-slate-900 mb-2">How It Works</h2>
                    <p className="text-slate-500 text-sm mb-8">Three simple steps to create professional, personalized cold emails.</p>

                    <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-4xl mx-auto">
                        {[
                            { title: "Enter Details", desc: "Fill in recipient and sender information, select your purpose, and add any relevant context.", icon: LayoutTemplate },
                            { title: "AI Generation", desc: "Our advanced AI analyzes your input and generates a personalized, professional cold email in seconds.", icon: Zap },
                            { title: "Copy & Send", desc: "Review, make any edits, and copy your cold email ready to send and get responses.", icon: Send }
                        ].map((step, i) => (
                            <div key={i} className="flex flex-col items-center">
                                <div className="w-12 h-12 bg-[#FF5722] rounded-lg text-white flex items-center justify-center mb-4 shadow-lg shadow-orange-200">
                                    <step.icon size={24} />
                                </div>
                                <h3 className="font-bold text-slate-900 mb-2">{step.title}</h3>
                                <p className="text-xs text-slate-500 leading-relaxed max-w-[220px]">{step.desc}</p>
                            </div>
                        ))}
                    </div>
                </div>

                {/* Key Features */}
                <div className="mb-16">
                    <div className="text-center mb-10">
                        <h2 className="text-2xl font-bold text-slate-900 mb-2">Key Features & Benefits</h2>
                        <p className="text-slate-500 text-sm">Industry-leading suite of AI tools designed for professional cold email outreach.</p>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                        {[
                            { title: "Cost Effective", desc: "Generate professional cold emails that increase sales leads. Pay only for what you need with our affordable plans.", icon: Zap },
                            { title: "Lightning Fast", desc: "Generate professional cold emails in under 10 seconds. No more spending hours crafting the perfect message.", icon: Zap },
                            { title: "Higher Response Rate", desc: "AI-optimized for engagement. Our emails are crafted using proven psychological triggers and best practices.", icon: Zap },
                            { title: "Advanced AI", desc: "Powered by GPT-4 and industry-leading quality. Each email is unique and tailored to your specific inputs.", icon: Zap },
                            { title: "Mobile Friendly", desc: "Access from any device. Create and edit cold emails on desktop, tablet, or smartphone.", icon: Smartphone },
                            { title: "Multiple Use Cases", desc: "Perfect for job seeking, networking, partnerships, mentoring requests, and more.", icon: Zap },
                        ].map((feat, i) => (
                            <Card key={i} className="border border-slate-200 shadow-sm hover:shadow-md transition-shadow">
                                <CardContent className="p-6">
                                    <div className="w-8 h-8 rounded bg-blue-50 text-blue-600 flex items-center justify-center mb-4">
                                        <feat.icon size={16} />
                                    </div>
                                    <h4 className="font-bold text-slate-900 text-sm mb-2">{feat.title}</h4>
                                    <p className="text-xs text-slate-500 leading-relaxed">{feat.desc}</p>
                                </CardContent>
                            </Card>
                        ))}
                    </div>
                </div>

                {/* Best Practices Section */}
                <div className="mb-16">
                    <div className="text-center mb-10">
                        <h2 className="text-2xl font-bold text-slate-900 mb-2">Best Practices</h2>
                        <p className="text-slate-500 text-sm">Tips to maximize the impact of your AI-generated cold emails</p>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                        <Card className="border border-slate-200 shadow-sm hover:shadow-md transition-shadow">
                            <CardContent className="p-8">
                                <div className="flex items-center gap-3 mb-6">
                                    <div className="w-10 h-10 rounded-lg bg-orange-100 flex items-center justify-center text-[#FF5722]">
                                        <BookOpen className="h-6 w-6" />
                                    </div>
                                    <h3 className="text-lg font-bold text-slate-900">Content Guidelines</h3>
                                </div>
                                <ul className="space-y-4">
                                    {[
                                        "Personalize each email: Research the recipient and customize your message",
                                        "Keep it concise: Respect their time with clear, direct messaging",
                                        "Show value first: Lead with what you can offer, not what you want",
                                        "Clear call-to-action: Make it easy for them to respond"
                                    ].map((item, i) => (
                                        <li key={i} className="flex gap-3 text-xs text-slate-600">
                                            <CheckCircle2 size={16} className="text-[#FF5722] flex-shrink-0" />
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
                                        <Clock className="h-6 w-6" />
                                    </div>
                                    <h3 className="text-lg font-bold text-slate-900">Timing & Strategy</h3>
                                </div>
                                <ul className="space-y-4">
                                    {[
                                        "Best send times: Tuesday - Thursday, 10 AM - 2 PM for highest open rates",
                                        "Follow up: Send a polite follow up after 5-7 days if no response",
                                        "Subject line: Use the AI-generated subject or personalize it further",
                                        "Track results: Monitor what works and refine your approach"
                                    ].map((item, i) => (
                                        <li key={i} className="flex gap-3 text-xs text-slate-600">
                                            <CheckCircle2 size={16} className="text-[#FF5722] flex-shrink-0" />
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
                        <h2 className="text-2xl font-bold text-slate-900 mb-2">Frequently Asked Questions</h2>
                        <p className="text-slate-500 text-sm">Common questions about our AI cold mail generator</p>
                    </div>

                    <div className="space-y-4">
                        {[
                            {
                                q: "How effective are AI-generated cold emails?",
                                a: "Our Gemini-powered system creates personalized, professional cold emails using proven engagement strategies. While results vary by industry and approach, users report response rates 2-3x higher than generic templates."
                            },
                            {
                                q: "Can I edit the generated emails?",
                                a: "Yes. All generated cold emails can be edited directly in the interface. We recommend personalizing them further with specific details about the recipient."
                            },
                            {
                                q: "What purposes can I use this for?",
                                a: "Perfect for job inquiries, networking, collaboration requests, mentorship, informational interviews, referral requests, and any professional cold outreach."
                            },
                            {
                                q: "How many cold emails can I generate?",
                                a: "We offer flexible plans based on your needs. TalentID Plus+ Membership includes 100 cold emails per month."
                            },
                            {
                                q: "Are my emails stored securely?",
                                a: "Yes. All generated emails are stored securely in your private history. Only you can access your cold email history and data."
                            }
                        ].map((faq, i) => (
                            <Card key={i} className="border border-slate-200 overflow-hidden">
                                <CardContent className="p-5 flex gap-4">
                                    <div className="flex-shrink-0 mt-1">
                                        <HelpCircle className="h-6 w-6 text-[#FF5722]" />
                                    </div>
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
