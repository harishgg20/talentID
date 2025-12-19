
"use client";

import { useState } from "react";
import { ResumeUploader } from "@/components/tools/ResumeUploader";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { CheckCircle2, AlertTriangle, ArrowRight, Star, Sparkles, Upload, User, MessageSquare, Check, BrainCircuit } from "lucide-react";
import { motion } from "framer-motion";

export default function ResumeReviewPage() {
    const [result, setResult] = useState<any>(null);

    return (
        <div className="min-h-screen bg-slate-50 pb-20">
            {/* Header */}
            <div className="bg-[#1A237E] text-white py-20 relative overflow-hidden">
                <div className="absolute top-0 right-0 w-96 h-96 bg-[#FF5722] rounded-full blur-[100px] opacity-20 transform translate-x-1/2 -translate-y-1/2"></div>

                <div className="container max-w-6xl relative z-10 text-center">
                    <Badge className="bg-[#FF5722] hover:bg-[#F4511E] mb-6 px-4 py-1 text-sm">
                        Powered by Google Gemini AI
                    </Badge>
                    <h1 className="text-4xl md:text-5xl font-bold mb-6 tracking-tight">
                        Check Your Resume Score Now
                    </h1>
                    <p className="text-xl text-blue-100 max-w-2xl mx-auto leading-relaxed">
                        Get instant details on your ATS compatibility, impact score, and actionable feedback to land 3x more interviews.
                    </p>
                </div>
            </div>

            <div className="container max-w-6xl -mt-10 relative z-20 px-4">

                {/* How It Works Section */}
                {!result && (
                    <div className="bg-white rounded-2xl shadow-xl p-10 md:p-16 mb-12 border border-slate-100">
                        <div className="text-center mb-16">
                            <h2 className="text-3xl font-bold text-slate-900 mb-2">How It Works</h2>
                            <p className="text-slate-500">Get your resume reviewed in 4 simple steps</p>
                        </div>

                        <div className="grid grid-cols-1 md:grid-cols-4 gap-8 relative">
                            {/* Connector Line */}
                            <div className="hidden md:block absolute top-[28px] left-0 w-full h-[2px] bg-orange-100 -z-10 translate-x-1/2 max-w-[75%]"></div>

                            {[
                                {
                                    step: 1,
                                    title: "Upload Resume",
                                    desc: "Choose your resume content directly and upload your resume (PDF).",
                                    icon: Upload
                                },
                                {
                                    step: 2,
                                    title: "AI Analysis",
                                    desc: "Our Gemini AI engine scans your resume for keywords and impact.",
                                    icon: BrainCircuit
                                },
                                {
                                    step: 3,
                                    title: "Detailed Review",
                                    desc: "AI identifies every section with personalized feedback instantly.",
                                    icon: MessageSquare
                                },
                                {
                                    step: 4,
                                    title: "Get Results",
                                    desc: "Receive actionable insights and ATS compatibility score.",
                                    icon: Check
                                }
                            ].map((item, idx) => (
                                <motion.div
                                    key={item.step}
                                    initial={{ opacity: 0, y: 20 }}
                                    animate={{ opacity: 1, y: 0 }}
                                    transition={{ delay: idx * 0.1 }}
                                    className="bg-white"
                                >
                                    <div className="flex flex-col items-center text-center group">
                                        <div className="w-14 h-14 rounded-full bg-[#FF5722] text-white flex items-center justify-center font-bold text-lg mb-6 shadow-lg shadow-orange-200 group-hover:scale-110 transition-transform">
                                            {item.step}
                                        </div>
                                        <div className="bg-white p-6 rounded-xl border border-slate-100 w-full min-h-[160px] shadow-sm hover:shadow-md transition-all">
                                            <div className="flex justify-center mb-4 text-[#FF5722]">
                                                <item.icon size={24} />
                                            </div>
                                            <h3 className="font-bold text-slate-800 mb-2">{item.title}</h3>
                                            <p className="text-xs text-slate-500 leading-relaxed">
                                                {item.desc}
                                            </p>
                                        </div>
                                    </div>
                                </motion.div>
                            ))}
                        </div>
                    </div>
                )}

                <div className="bg-white rounded-2xl shadow-xl border border-slate-100 overflow-hidden">
                    {!result ? (
                        <div className="p-10 md:p-20 bg-slate-50/50">
                            <ResumeUploader onAnalysisComplete={setResult} />
                        </div>
                    ) : (
                        <div className="p-8 md:p-12">
                            {/* Results View */}
                            <div className="flex flex-col md:flex-row gap-8 mb-8">
                                <div className="flex-1">
                                    <div className="flex items-center justify-between mb-2">
                                        <h2 className="text-2xl font-bold text-slate-900">Analysis Report</h2>
                                        <Button variant="ghost" onClick={() => setResult(null)}>Analyze Another</Button>
                                    </div>
                                    <p className="text-slate-500 mb-6">{result.summary}</p>

                                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                                        <Card className="bg-green-50 border-green-100">
                                            <CardContent className="p-6">
                                                <h3 className="flex items-center gap-2 font-bold text-green-700 mb-4">
                                                    <CheckCircle2 size={20} /> Strengths
                                                </h3>
                                                <ul className="space-y-2">
                                                    {result.strengths.map((s: string, i: number) => (
                                                        <li key={i} className="text-sm text-green-800 flex items-start gap-2">
                                                            <span className="mt-1.5 h-1.5 w-1.5 rounded-full bg-green-500 flex-shrink-0" /> {s}
                                                        </li>
                                                    ))}
                                                </ul>
                                            </CardContent>
                                        </Card>

                                        <Card className="bg-red-50 border-red-100">
                                            <CardContent className="p-6">
                                                <h3 className="flex items-center gap-2 font-bold text-red-700 mb-4">
                                                    <AlertTriangle size={20} /> Improvements
                                                </h3>
                                                <ul className="space-y-2">
                                                    {result.weaknesses.map((w: string, i: number) => (
                                                        <li key={i} className="text-sm text-red-800 flex items-start gap-2">
                                                            <span className="mt-1.5 h-1.5 w-1.5 rounded-full bg-red-500 flex-shrink-0" /> {w}
                                                        </li>
                                                    ))}
                                                </ul>
                                            </CardContent>
                                        </Card>
                                    </div>
                                </div>

                                <div className="w-full md:w-80 flex-shrink-0">
                                    <Card className="bg-slate-900 text-white border-0 h-full">
                                        <CardContent className="p-8 flex flex-col items-center justify-center h-full text-center">
                                            <div className="w-32 h-32 rounded-full border-8 border-[#FF5722] flex items-center justify-center text-5xl font-bold mb-4">
                                                {result.score}
                                            </div>
                                            <div className="text-slate-300 font-medium mb-6">Overall Score</div>

                                            <div className="w-full space-y-4 text-left">
                                                <div>
                                                    <div className="flex justify-between text-xs mb-1 text-slate-400">
                                                        <span>ATS Compatibility</span>
                                                        <span className={result.ats_compatibility === 'High' ? 'text-green-400' : 'text-yellow-400'}>
                                                            {result.ats_compatibility}
                                                        </span>
                                                    </div>
                                                    <div className="h-2 bg-white/10 rounded-full overflow-hidden">
                                                        <div
                                                            className={`h-full ${result.ats_compatibility === 'High' ? 'bg-green-500' : 'bg-yellow-500'}`}
                                                            style={{ width: result.ats_compatibility === 'High' ? '90%' : '60%' }}
                                                        />
                                                    </div>
                                                </div>
                                            </div>
                                        </CardContent>
                                    </Card>
                                </div>
                            </div>

                            {/* Suggestions */}
                            <div className="bg-white border rounded-xl p-6">
                                <h3 className="font-bold text-slate-900 mb-4 flex items-center gap-2">
                                    <Sparkles className="text-[#FF5722]" size={20} /> AI Suggestions
                                </h3>
                                <div className="grid gap-3">
                                    {result.suggestions.map((s: string, i: number) => (
                                        <div key={i} className="flex gap-3 items-start p-3 bg-slate-50 rounded-lg">
                                            <div className="mt-1 text-[#FF5722] font-bold text-xs border border-[#FF5722] px-1.5 py-0.5 rounded">
                                                TIP {i + 1}
                                            </div>
                                            <p className="text-sm text-slate-600">{s}</p>
                                        </div>
                                    ))}
                                </div>
                            </div>
                        </div>
                    )}
                </div>
            </div>
        </div>
    );
}
