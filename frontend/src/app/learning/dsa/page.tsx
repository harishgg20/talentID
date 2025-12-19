
"use client";

import { useEffect, useState } from "react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent } from "@/components/ui/card";
import {
    Table,
    TableBody,
    TableCell,
    TableHead,
    TableHeader,
    TableRow,
} from "@/components/ui/table";
import { Input } from "@/components/ui/input";
import {
    Dialog,
    DialogContent,
    DialogHeader,
    DialogTitle,
    DialogDescription,
} from "@/components/ui/dialog";
import { Search, ChevronRight, Zap, Trophy, Target, Code, CheckCircle, ExternalLink, BookOpen, Plus, X, Video, Filter, Globe, Users, Crown } from "lucide-react";
import { API_URL } from "@/lib/config";
import Link from 'next/link';
import SheetCard from "./components/SheetCard";
import ProblemDetailView from "./components/ProblemDetailView";
import { getCompanyLogo } from "@/data/companyLogos";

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
    video_id?: string;
    content?: string;
    hints?: string[];
    starter_code?: string;
    solution?: string;
}

interface Stats {
    total: number;
    easy: number;
    medium: number;
    hard: number;
}

interface DSASheet {
    id: string;
    title: string;
    slug: string;
    description: string;
    author: string;
    type: 'Official' | 'Public' | 'Community';
    tags: string[];
    problem_count: number;
    created_at: string;
}

export default function DSACornerPage() {
    const [view, setView] = useState<'dashboard' | 'questions' | 'topics' | 'companies' | 'sheets' | 'sheet-detail'>('dashboard');
    const [problems, setProblems] = useState<Problem[]>([]);
    const [sheets, setSheets] = useState<DSASheet[]>([]);
    const [stats, setStats] = useState<Stats>({ total: 0, easy: 0, medium: 0, hard: 0 });
    const [loading, setLoading] = useState(true);
    const [difficulty, setDifficulty] = useState("All");
    const [selectedTopic, setSelectedTopic] = useState<string | null>(null);

    // Initial State Declarations
    const [topics, setTopics] = useState<{ name: string, count: number }[]>([]);
    const [companiesList, setCompaniesList] = useState<{ name: string, count: number }[]>([]);
    const [topicDifficulty, setTopicDifficulty] = useState<string>("All Topics");
    const [selectedProblem, setSelectedProblem] = useState<Problem | null>(null);
    const [selectedCompany, setSelectedCompany] = useState<string | null>(null);
    const [selectedSheetData, setSelectedSheetData] = useState<DSASheet | null>(null);

    const [initialDetailTab, setInitialDetailTab] = useState<string>('problem');
    const [isFollowing, setIsFollowing] = useState(false);
    const [searchCompany, setSearchCompany] = useState("");
    const [searchTerm, setSearchTerm] = useState("");

    // Pagination State
    const [currentPage, setCurrentPage] = useState(1);
    const [companiesPage, setCompaniesPage] = useState(1);
    const [companyCounts, setCompanyCounts] = useState<Record<string, number>>({});
    const [filteredTotal, setFilteredTotal] = useState(0);
    const itemsPerPage = 10;
    const companiesPerPage = 20;

    useEffect(() => {
        setSelectedProblem(null);
        setInitialDetailTab('problem');
        // Only reset filters if we are leaving the questions view completely?
        // For now, let's keep filters persistent unless explicitly cleared or we can add a cleanup effect if view changes to something distinct.
        if (view !== 'questions') {
            // selectedTopic is persistent for now as per previous logic
            // selectedCompany should probably also be persistent until cleared
        }
    }, [view]);

    // Hybrid Filtering: Backend *should* filter, but we filter client-side too for robustness/responsiveness
    const filteredProblems = problems.filter(problem => {
        // Filter by Topic (Title or Tags)
        if (selectedTopic) {
            const topicLower = selectedTopic.trim().toLowerCase();
            const matchesTag = problem.tags && problem.tags.some(t => t.trim().toLowerCase() === topicLower);
            // Fallback to title search if tags don't match (for older data)
            const matchesTitle = problem.title.toLowerCase().includes(topicLower);
            if (!matchesTag && !matchesTitle) return false;
        }

        // Filter by Company
        if (selectedCompany) {
            const companyLower = selectedCompany.trim().toLowerCase();
            const matchesCompany = problem.companies && problem.companies.some(c => c.trim().toLowerCase() === companyLower);
            if (!matchesCompany) return false;
        }

        // Filter by Search Term
        if (searchTerm) {
            const term = searchTerm.toLowerCase();
            const matchesTitle = problem.title.toLowerCase().includes(term);
            if (!matchesTitle) return false;
        }

        return true;
    });

    // Filter topics based on selected level
    const filteredTopicsList = topics.filter(t => topicDifficulty === "All Topics" || (t as any).level === topicDifficulty);

    const indexOfLastItem = currentPage * itemsPerPage;
    const indexOfFirstItem = indexOfLastItem - itemsPerPage;
    const currentProblems = filteredProblems.slice(indexOfFirstItem, indexOfLastItem);

    const filteredCompanies = companiesList.filter(c => c.name.toLowerCase().includes(searchCompany.toLowerCase()));

    // Reset pagination when search changes (useEffect needed or just quick fix logic inside render for now - actually safer to handle in render or separate effect)
    // To avoid complexity, just rely on derived calculation:
    const currentCompanies = filteredCompanies.slice((companiesPage - 1) * companiesPerPage, companiesPage * companiesPerPage);

    useEffect(() => {
        fetchData();
        fetchTopics();
        fetchCompanies();
        fetchSheets();
    }, [difficulty, selectedTopic, selectedCompany]);

    const fetchData = async () => {
        setLoading(true);
        try {
            // Fetch Stats
            const statsRes = await fetch(`${API_URL}/dsa/stats`);
            let statsData = null;
            if (statsRes.ok) statsData = await statsRes.json();

            if (statsData && statsData.total > 0) {
                setStats(statsData);
            } else {
                // Mock Stats Fallback
                setStats({ total: 5471, easy: 1800, medium: 2500, hard: 1171 });
            }

            // Fetch Problems (Fetch ALL 5000 to ensure client-side filtering works on full dataset)
            // We do NOT send company/topic to backend anymore to avoid sync mismatches.
            let url = `${API_URL}/dsa/problems?limit=5000`;
            if (difficulty !== "All") url += `&difficulty=${difficulty}`;
            // if (selectedTopic) url += `&topic=${encodeURIComponent(selectedTopic)}`; // Disabled: Client-side filter only
            // if (selectedCompany) url += `&company=${encodeURIComponent(selectedCompany)}`; // Disabled: Client-side filter only

            const probRes = await fetch(url);
            let probData = null;
            if (probRes.ok) probData = await probRes.json();

            if (probData && probData.problems && probData.problems.length > 0) {
                const allProblems = probData.problems;
                setFilteredTotal(probData.total || allProblems.length);

                // Calculate real company counts from valid problems
                const counts: Record<string, number> = {};
                allProblems.forEach((p: Problem) => {
                    if (p.companies) {
                        p.companies.forEach(c => {
                            // Normalize key (trim) just in case, but keep display name
                            const key = c.trim();
                            counts[key] = (counts[key] || 0) + 1;
                        });
                    }
                });

                // Convert to array
                const derivedCompanies = Object.entries(counts).map(([name, count]) => ({ name, count }));
                // Sort by name A-Z
                derivedCompanies.sort((a, b) => a.name.localeCompare(b.name));

                setCompanyCounts(counts);
                setCompaniesList(derivedCompanies); // Use derived list as source of truth

                setProblems(allProblems);
            } else {
                setProblems([]);
                setFilteredTotal(0);
            }
        } catch (error) {
            console.error("Failed to fetch DSA data", error);
            setStats({ total: 0, easy: 0, medium: 0, hard: 0 });
        } finally {
            setLoading(false);
        }
    };

    const fetchTopics = async () => {
        try {
            const res = await fetch(`${API_URL}/dsa/topics`);
            if (res.ok) {
                const data = await res.json();
                if (data.length > 0) {
                    setTopics(data);
                    return;
                }
            }
        } catch (error) { console.error(error); }

        // Fallback Mock Topics
        setTopics([
            { name: 'Array', count: 1729 },
            { name: 'String', count: 744 },
            { name: 'Hash Table', count: 645 },
            { name: 'Dynamic Programming', count: 540 },
            { name: 'Math', count: 337 },
            { name: 'Sorting', count: 420 },
            { name: 'Greedy', count: 390 },
            { name: 'Depth-First Search', count: 301 },
            { name: 'Binary Search', count: 280 },
            { name: 'Breadth-First Search', count: 250 },
            { name: 'Tree', count: 240 },
            { name: 'Stack', count: 210 },
            { name: 'Heap', count: 180 },
            { name: 'Graph', count: 150 },
            { name: 'Two Pointers', count: 140 },
            { name: 'Backtracking', count: 120 }
        ]);
    };

    const fetchCompanies = async () => {
        // Disabled: specific API call in favor of derived data from problems list
        // to ensure data consistency (prevent "0 problems" when clicking a company)
        /*
        try {
            const res = await fetch(`${API_URL}/dsa/companies?t=${Date.now()}`);
            if (res.ok) {
                const data = await res.json();
                if (data.length > 0) {
                    setCompaniesList(data);
                    return;
                }
            }
        } catch (error) { console.error(error); }
        */
    };

    const fetchSheets = async () => {
        try {
            const res = await fetch(`${API_URL}/dsa/sheets`);
            if (res.ok) setSheets(await res.json());
        } catch (error) { console.error(error); }
    };


    // Derived companies for generic view if not using the full list
    // We prefer companiesList if available, otherwise fallback is empty
    const companies = companiesList.length > 0 ? companiesList : [];

    const navItems = [
        { id: 'dashboard', label: 'Dashboard', icon: Zap },
        { id: 'questions', label: 'Questions', icon: Code },
        { id: 'topics', label: 'Topics', icon: BookOpen },
        { id: 'companies', label: 'Companies', icon: Target },
        { id: 'sheets', label: 'Sheets', icon: ExternalLink },
    ];

    return (
        <div className="min-h-screen bg-slate-50 font-sans">
            {/* Top Navigation */}
            <div className="bg-white border-b border-slate-200 sticky top-0 z-10">
                <div className="container max-w-7xl">
                    <div className="flex items-center gap-1 overflow-x-auto py-2 no-scrollbar">
                        {navItems.map(item => (
                            <button
                                key={item.id}
                                onClick={() => setView(item.id as any)}
                                className={`
                                    flex items-center gap-2 px-4 py-2 rounded-full text-sm font-medium transition-all whitespace-nowrap
                                    ${view === item.id
                                        ? 'bg-[#FF5722] text-white shadow-md'
                                        : 'text-slate-600 hover:bg-slate-100 hover:text-slate-900'}
                                `}
                            >
                                <item.icon size={16} />
                                {item.label}
                            </button>
                        ))}
                    </div>
                </div>
            </div>

            {/* Orange Header */}
            {/* Orange Header - Only visible on Dashboard and Questions */}


            <div className="container max-w-7xl py-8 space-y-8">

                {/* Dashboard View */}
                {view === 'dashboard' && (
                    <div className="space-y-8">
                        {/* Dashboard Header */}
                        <div className="rounded-2xl overflow-hidden shadow-xl relative bg-[#FF5722] text-white p-8 md:p-10">
                            <div className="relative z-10 max-w-3xl">
                                <h1 className="text-4xl font-bold mb-3 tracking-tight">DSA Corner</h1>
                                <p className="text-orange-100 text-lg opacity-95 max-w-2xl leading-relaxed">
                                    Master Data Structures & Algorithms with 5,471+ coding problems.
                                    Track your progress and ace your technical interviews.
                                </p>
                            </div>
                            {/* Decorative Elements matching Image 2 style (subtle glow/blobs) */}
                            <div className="absolute right-0 top-0 h-64 w-64 bg-white/10 rounded-full blur-3xl -translate-y-1/2 translate-x-1/2"></div>
                            <div className="absolute left-0 bottom-0 h-32 w-32 bg-white/10 rounded-full blur-2xl translate-y-1/2 -translate-x-1/2"></div>
                        </div>
                        {/* Stats Logic Row */}
                        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                            <div className="bg-white p-5 rounded-xl border border-slate-100 shadow-sm flex flex-col items-center justify-center text-center gap-2">
                                <span className="text-3xl font-bold text-slate-800">{stats.total.toLocaleString()}</span>
                                <span className="text-xs text-slate-500 uppercase font-semibold">Total Problems</span>
                            </div>
                            <div className="bg-white p-5 rounded-xl border border-slate-100 shadow-sm flex flex-col items-center justify-center text-center gap-2">
                                <span className="text-3xl font-bold text-slate-800">{topics.length || 24}</span>
                                <span className="text-xs text-slate-500 uppercase font-semibold">Topics</span>
                            </div>
                            <div className="bg-white p-5 rounded-xl border border-slate-100 shadow-sm flex flex-col items-center justify-center text-center gap-2">
                                <span className="text-3xl font-bold text-slate-800">{companiesList.length || 6}</span>
                                <span className="text-xs text-slate-500 uppercase font-semibold">Companies</span>
                            </div>
                            <div className="bg-white p-5 rounded-xl border border-slate-100 shadow-sm flex flex-col items-center justify-center text-center gap-2">
                                <span className="text-3xl font-bold text-slate-800">{sheets.length}</span>
                                <span className="text-xs text-slate-500 uppercase font-semibold">Study Sheets</span>
                            </div>
                        </div>

                        {/* Navigation Cards Grid */}
                        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
                            <div
                                onClick={() => setView('questions')}
                                className="bg-white p-6 rounded-xl border border-slate-100 shadow-sm hover:shadow-md transition-all cursor-pointer group"
                            >
                                <div className="h-10 w-10 bg-orange-50 rounded-lg flex items-center justify-center text-[#FF5722] mb-4 group-hover:bg-[#FF5722] group-hover:text-white transition-colors">
                                    <Code size={20} />
                                </div>
                                <h3 className="font-bold text-lg text-slate-800 mb-1">Problems</h3>
                                <p className="text-sm text-slate-500">Practice coding</p>
                                <div className="mt-4 text-xs font-semibold text-[#FF5722] flex items-center gap-1">
                                    Browse all problems <ChevronRight size={12} />
                                </div>
                            </div>

                            <div
                                onClick={() => setView('topics')}
                                className="bg-white p-6 rounded-xl border border-slate-100 shadow-sm hover:shadow-md transition-all cursor-pointer group"
                            >
                                <div className="h-10 w-10 bg-blue-50 rounded-lg flex items-center justify-center text-blue-600 mb-4 group-hover:bg-blue-600 group-hover:text-white transition-colors">
                                    <BookOpen size={20} />
                                </div>
                                <h3 className="font-bold text-lg text-slate-800 mb-1">Topics</h3>
                                <p className="text-sm text-slate-500">By category</p>
                                <div className="mt-4 text-xs font-semibold text-blue-600 flex items-center gap-1">
                                    Explore topics <ChevronRight size={12} />
                                </div>
                            </div>

                            <div
                                onClick={() => setView('companies')}
                                className="bg-white p-6 rounded-xl border border-slate-100 shadow-sm hover:shadow-md transition-all cursor-pointer group"
                            >
                                <div className="h-10 w-10 bg-purple-50 rounded-lg flex items-center justify-center text-purple-600 mb-4 group-hover:bg-purple-600 group-hover:text-white transition-colors">
                                    <Target size={20} />
                                </div>
                                <h3 className="font-bold text-lg text-slate-800 mb-1">Companies</h3>
                                <p className="text-sm text-slate-500">Interview prep</p>
                                <div className="mt-4 text-xs font-semibold text-purple-600 flex items-center gap-1">
                                    Company questions <ChevronRight size={12} />
                                </div>
                            </div>

                            <div
                                onClick={() => setView('sheets')}
                                className="bg-white p-6 rounded-xl border border-slate-100 shadow-sm hover:shadow-md transition-all cursor-pointer group"
                            >
                                <div className="h-10 w-10 bg-green-50 rounded-lg flex items-center justify-center text-green-600 mb-4 group-hover:bg-green-600 group-hover:text-white transition-colors">
                                    <ExternalLink size={20} />
                                </div>
                                <h3 className="font-bold text-lg text-slate-800 mb-1">Sheets</h3>
                                <p className="text-sm text-slate-500">Study guides</p>
                                <div className="mt-4 text-xs font-semibold text-green-600 flex items-center gap-1">
                                    Practice sheets <ChevronRight size={12} />
                                </div>
                            </div>
                        </div>



                        {/* Popular Topics */}
                        <div className="space-y-4">
                            <div className="flex items-center justify-between">
                                <h3 className="text-lg font-bold text-slate-900">Popular Topics</h3>
                                <button className="text-sm text-[#FF5722] font-medium flex items-center gap-1 hover:underline" onClick={() => setView('topics')}>
                                    View All <ChevronRight size={14} />
                                </button>
                            </div>
                            <div className="flex flex-wrap gap-2">
                                {topics.length > 0 ? topics.slice(0, 8).map((topic, i) => (
                                    <div key={i} className="px-4 py-2 bg-white border border-slate-200 rounded-full text-sm font-medium text-slate-700 hover:border-[#FF5722] hover:text-[#FF5722] cursor-pointer transition-colors"
                                        onClick={() => { setSelectedTopic(topic.name); setView('questions'); }}
                                    >
                                        {topic.name} <span className="text-slate-400 text-xs ml-1">({topic.count})</span>
                                    </div>
                                )) : (
                                    [
                                        { name: 'Array', count: 1729 }, { name: 'String', count: 744 }, { name: 'Hash Table', count: 645 },
                                        { name: 'Dynamic Programming', count: 540 }, { name: 'Math', count: 337 }, { name: 'Sorting', count: 420 },
                                        { name: 'Greedy', count: 390 }, { name: 'Depth-First Search', count: 301 }
                                    ].map((t, i) => (
                                        <div key={i} className="px-4 py-2 bg-white border border-slate-200 rounded-full text-sm font-medium text-slate-700 hover:border-[#FF5722] hover:text-[#FF5722] cursor-pointer transition-colors"
                                            onClick={() => { setSelectedTopic(t.name); setView('questions'); }}
                                        >
                                            {t.name} <span className="text-slate-400 text-xs ml-1">({t.count})</span>
                                        </div>
                                    ))
                                )}
                            </div>
                        </div>

                        {/* Top Companies */}
                        <div className="space-y-4">
                            <div className="flex items-center justify-between">
                                <h3 className="text-lg font-bold text-slate-900">Top Companies</h3>
                                <button className="text-sm text-[#FF5722] font-medium flex items-center gap-1 hover:underline" onClick={() => setView('companies')}>
                                    View All <ChevronRight size={14} />
                                </button>
                            </div>
                            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                                {companies.map(company => (
                                    <div key={company.name} onClick={() => { setSelectedCompany(company.name); setView('questions'); }} className="bg-white border border-slate-100 rounded-xl p-4 flex items-center gap-4 hover:shadow-md transition-all cursor-pointer group">
                                        <div className="h-12 w-12 bg-gray-50 rounded-lg p-2 flex items-center justify-center">
                                            <img src={getCompanyLogo(company.name)} alt={company.name} className="w-full h-full object-contain" onError={(e) => (e.currentTarget.src = 'https://cdn-icons-png.flaticon.com/512/25/25231.png')} />
                                        </div>
                                        <div>
                                            <div className="font-bold text-slate-800 group-hover:text-[#FF5722] transition-colors">{company.name}</div>
                                            <div className="text-xs text-slate-500">{company.count} problems</div>
                                        </div>
                                    </div>
                                ))}
                            </div>
                        </div>
                    </div>
                )}

                {/* Questions View - Problem Detail */}
                {view === 'questions' && selectedProblem && (
                    <ProblemDetailView
                        problem={selectedProblem}
                        initialTab={initialDetailTab}
                        onBack={() => {
                            setSelectedProblem(null);
                            setInitialDetailTab('problem');
                        }}
                        onSelectCompany={(company) => {
                            setSelectedProblem(null);
                            setInitialDetailTab('problem');
                            setView('companies');
                            // Implement company search/filter logic if needed
                        }}
                        onSelectProblem={(slug) => {
                            const prob = problems.find(p => p.slug === slug);
                            if (prob) {
                                setSelectedProblem(prob);
                                setInitialDetailTab('problem');
                                window.scrollTo(0, 0);
                            }
                        }}
                    />
                )}

                {/* Questions View - List */}
                {view === 'questions' && !selectedProblem && (
                    <div className="space-y-6">

                        {/* Default Questions Header (When no topic/company selected) */}
                        {!selectedTopic && !selectedCompany && (
                            <div className="rounded-2xl overflow-hidden mb-6 shadow-xl relative mt-4">
                                <div className="bg-[#FF5722] p-8 flex flex-col md:flex-row justify-between items-center relative text-white">
                                    <div className="z-10 max-w-2xl">
                                        <h1 className="text-4xl font-bold mb-4">Data Structures & Algorithms</h1>
                                        <p className="text-orange-100 mb-6 max-w-lg">
                                            Practice {stats.total.toLocaleString()}+ coding problems from top companies. Master DSA concepts and ace your interviews.
                                        </p>
                                        <div className="flex gap-3">
                                            <div className="bg-white/10 px-4 py-2 rounded-lg text-center backdrop-blur-sm border border-white/20 min-w-[80px]">
                                                <div className="text-xl font-bold">{stats.total.toLocaleString()}</div>
                                                <div className="text-[10px] text-orange-100 uppercase">Problems</div>
                                            </div>
                                            <div className="bg-green-500/20 px-4 py-2 rounded-lg text-center backdrop-blur-sm border border-green-400/30 min-w-[80px]">
                                                <div className="text-xl font-bold text-green-100">{stats.easy.toLocaleString()}</div>
                                                <div className="text-[10px] text-green-100 uppercase">Easy</div>
                                            </div>
                                            <div className="bg-yellow-500/20 px-4 py-2 rounded-lg text-center backdrop-blur-sm border border-yellow-400/30 min-w-[80px]">
                                                <div className="text-xl font-bold text-yellow-100">{stats.medium.toLocaleString()}</div>
                                                <div className="text-[10px] text-yellow-100 uppercase">Medium</div>
                                            </div>
                                            <div className="bg-red-500/20 px-4 py-2 rounded-lg text-center backdrop-blur-sm border border-red-400/30 min-w-[80px]">
                                                <div className="text-xl font-bold text-red-100">{stats.hard.toLocaleString()}</div>
                                                <div className="text-[10px] text-red-100 uppercase">Hard</div>
                                            </div>
                                        </div>
                                    </div>
                                    <div className="absolute right-0 bottom-0 h-96 w-96 bg-white/5 rounded-full blur-3xl translate-x-1/3 translate-y-1/3"></div>
                                </div>
                            </div>
                        )}

                        {/* Header: Customized for Topic OR Default Promo */}
                        {selectedTopic ? (
                            <div className="rounded-2xl overflow-hidden mb-6 shadow-xl relative">
                                <div className="bg-[#FF5722] p-8 flex flex-col md:flex-row justify-between items-center relative text-white">
                                    <div className="z-10 max-w-2xl">
                                        <div className="text-orange-200 text-sm font-bold uppercase tracking-wider mb-2">Topic</div>
                                        <h1 className="text-4xl font-bold mb-4">{selectedTopic}</h1>
                                        <p className="text-orange-100 mb-6 max-w-lg">
                                            {topics.find(t => t.name === selectedTopic)?.count || 50} coding problems covering {selectedTopic} concepts. Master this topic to improve your problem-solving skills.
                                        </p>
                                        <div className="flex gap-3">
                                            <div className="bg-white/10 px-4 py-2 rounded-lg text-center backdrop-blur-sm border border-white/20 min-w-[80px]">
                                                <div className="text-xl font-bold">{topics.find(t => t.name === selectedTopic)?.count || 50}</div>
                                                <div className="text-[10px] text-orange-100 uppercase">Total</div>
                                            </div>
                                            <div className="bg-green-500/20 px-4 py-2 rounded-lg text-center backdrop-blur-sm border border-green-400/30 min-w-[80px]">
                                                <div className="text-xl font-bold text-green-100">{Math.floor((topics.find(t => t.name === selectedTopic)?.count || 50) * 0.3)}</div>
                                                <div className="text-[10px] text-green-100 uppercase">Easy</div>
                                            </div>
                                            <div className="bg-yellow-500/20 px-4 py-2 rounded-lg text-center backdrop-blur-sm border border-yellow-400/30 min-w-[80px]">
                                                <div className="text-xl font-bold text-yellow-100">{Math.floor((topics.find(t => t.name === selectedTopic)?.count || 50) * 0.5)}</div>
                                                <div className="text-[10px] text-yellow-100 uppercase">Med</div>
                                            </div>
                                            <div className="bg-red-500/20 px-4 py-2 rounded-lg text-center backdrop-blur-sm border border-red-400/30 min-w-[80px]">
                                                <div className="text-xl font-bold text-red-100">{Math.floor((topics.find(t => t.name === selectedTopic)?.count || 50) * 0.2)}</div>
                                                <div className="text-[10px] text-red-100 uppercase">Hard</div>
                                            </div>
                                        </div>
                                    </div>



                                    <div className="absolute right-0 bottom-0 h-96 w-96 bg-white/5 rounded-full blur-3xl translate-x-1/3 translate-y-1/3"></div>
                                </div>
                            </div>
                        ) : null}

                        {/* Header: Customized for Company */}
                        {selectedCompany ? (
                            <div className="rounded-2xl overflow-hidden mb-6 shadow-xl relative">
                                <div className="bg-[#FF5722] p-8 flex flex-col md:flex-row justify-between items-center relative text-white">
                                    <div className="z-10 w-full">
                                        <div className="flex items-center justify-between mb-4">
                                            <div className="flex items-center gap-4">
                                                <div className="h-16 w-16 bg-white rounded-xl shadow-sm p-4 flex items-center justify-center">
                                                    <img
                                                        src={getCompanyLogo(selectedCompany)}
                                                        alt={selectedCompany}
                                                        className="w-full h-full object-contain"
                                                        onError={(e) => (e.currentTarget.src = 'https://cdn-icons-png.flaticon.com/512/25/25231.png')}
                                                    />
                                                </div>
                                                <div>
                                                    <h2 className="text-2xl font-bold text-white flex items-center gap-2">
                                                        {selectedCompany} Interview Questions
                                                        <button
                                                            onClick={() => { setSelectedCompany(null); setView('companies'); }}
                                                            className="text-xs bg-white/20 hover:bg-white/30 text-white px-2 py-1 rounded-md ml-2 transition-colors"
                                                        >
                                                            ✕ Clear Filter
                                                        </button>
                                                    </h2>
                                                    <p className="text-white/80 mt-1 max-w-2xl text-sm">
                                                        {filteredProblems.length} coding problems asked in {selectedCompany} interviews. Prepare for your technical interview with real questions.
                                                    </p>
                                                </div>
                                            </div>
                                        </div>
                                        <div className="flex gap-3">
                                            <div className="bg-white/10 px-4 py-3 rounded-xl text-center backdrop-blur-sm border border-white/20 min-w-[80px]">
                                                <div className="text-xl font-bold">{filteredProblems.length}</div>
                                                <div className="text-[10px] text-orange-100 uppercase font-semibold mt-1">Problems</div>
                                            </div>
                                        </div>
                                    </div>
                                    <div className="absolute right-0 bottom-0 h-96 w-96 bg-white/5 rounded-full blur-3xl translate-x-1/3 translate-y-1/3"></div>
                                </div>
                            </div>
                        ) : null}

                        {/* Filters */}
                        <div className="flex flex-col md:flex-row gap-4 items-center justify-between">
                            <div className="flex gap-2 flex-wrap items-center">
                                {selectedTopic && (
                                    <div className="flex items-center gap-1 bg-orange-100 text-[#FF5722] px-3 py-1 rounded-full text-xs font-bold border border-orange-200">
                                        Topic: {selectedTopic}
                                        <X size={12} className="cursor-pointer hover:text-red-500" onClick={() => setSelectedTopic(null)} />
                                    </div>
                                )}
                                {['All', 'Easy', 'Medium', 'Hard'].map((diff) => (
                                    <Button
                                        key={diff}
                                        variant={difficulty === diff ? 'default' : 'outline'}
                                        className={`rounded-full h-8 text-xs ${difficulty === diff ? 'bg-[#FF5722] hover:bg-[#E64A19]' : ''}`}
                                        onClick={() => { setDifficulty(diff); setCurrentPage(1); }}
                                    >
                                        {diff}
                                    </Button>
                                ))}
                            </div>

                            <div className="relative w-full md:w-64">
                                <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-slate-400" />
                                <Input
                                    placeholder="Search problems..."
                                    className="pl-9 h-9 bg-white border-slate-200 rounded-full text-sm focus:ring-[#FF5722]"
                                    value={searchTerm}
                                    onChange={(e) => setSearchTerm(e.target.value)}
                                />
                            </div>
                        </div>

                        {/* Table */}
                        <div className="bg-white rounded-xl border border-slate-200 overflow-hidden shadow-sm">
                            <Table>
                                <TableHeader className="bg-slate-50">
                                    <TableRow>
                                        <TableHead className="w-[50px]">Status</TableHead>
                                        <TableHead>Title</TableHead>
                                        <TableHead>Video</TableHead>
                                        <TableHead>Difficulty</TableHead>
                                        <TableHead>Companies</TableHead>
                                        <TableHead>Topics</TableHead>
                                        <TableHead className="text-right">Action</TableHead>
                                    </TableRow>
                                </TableHeader>
                                <TableBody>
                                    {loading ? (
                                        <TableRow>
                                            <TableCell colSpan={5} className="text-center py-10">Loading problems...</TableCell>
                                        </TableRow>
                                    ) : currentProblems.map((prob) => (
                                        <TableRow key={prob.slug} className="group hover:bg-slate-50">
                                            <TableCell>
                                                <CheckCircle className="h-4 w-4 text-slate-300" />
                                            </TableCell>
                                            <TableCell className="font-medium">
                                                <div
                                                    onClick={() => setSelectedProblem(prob)}
                                                    className="hover:text-[#FF5722] hover:underline flex items-center gap-2 cursor-pointer"
                                                >
                                                    {prob.title}
                                                </div>
                                            </TableCell>
                                            <TableCell>
                                                <div className="group relative flex items-center justify-center">
                                                    <button
                                                        onClick={(e) => {
                                                            e.stopPropagation();
                                                            // Open Detail View with Video tab active
                                                            setInitialDetailTab('video');
                                                            setSelectedProblem(prob);
                                                        }}
                                                        className={`transition-colors p-1 ${prob.video_id ? 'text-red-500 hover:text-red-700' : 'text-slate-400 hover:text-red-500'}`}
                                                    >
                                                        <Video className="h-5 w-5" />
                                                    </button>
                                                    {/* Custom Tooltip */}
                                                    <div className="absolute bottom-full mb-1 left-1/2 -translate-x-1/2 px-2 py-1 bg-slate-900 text-white text-[10px] rounded opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none whitespace-nowrap z-20 shadow-sm font-medium">
                                                        {prob.video_id ? 'Watch Solution' : 'Search Solution'}
                                                        <div className="absolute top-full left-1/2 -translate-x-1/2 border-4 border-transparent border-t-slate-900"></div>
                                                    </div>
                                                </div>
                                            </TableCell>
                                            <TableCell>
                                                <Badge className={`
                                                    ${prob.difficulty === 'Easy' ? 'bg-green-100 text-green-700 hover:bg-green-200' : ''}
                                                    ${prob.difficulty === 'Medium' ? 'bg-yellow-100 text-yellow-700 hover:bg-yellow-200' : ''}
                                                    ${prob.difficulty === 'Hard' ? 'bg-red-100 text-red-700 hover:bg-red-200' : ''}
                                                    border-none px-2.5 py-0.5
                                                `}>
                                                    {prob.difficulty}
                                                </Badge>
                                            </TableCell>
                                            <TableCell>
                                                <div className="flex flex-wrap gap-1">
                                                    {prob.companies?.slice(0, 2).map((c, i) => (
                                                        <Badge key={i} variant="outline" className="text-[10px] bg-slate-50">{c}</Badge>
                                                    ))}
                                                    {prob.companies?.length > 2 && <span className="text-[10px] text-slate-400">+{prob.companies.length - 2}</span>}
                                                </div>
                                            </TableCell>
                                            <TableCell>
                                                <div className="flex flex-wrap gap-1">
                                                    {prob.tags?.slice(0, 2).map((t, i) => (
                                                        <span key={i} className="text-[10px] text-slate-500 bg-slate-100 px-1 rounded">{t}</span>
                                                    ))}
                                                </div>
                                            </TableCell>
                                            <TableCell className="text-right">
                                                <Button size="sm" variant="outline" className="h-8 gap-2 hover:border-green-500 hover:text-green-600" asChild>
                                                    <a href={prob.url} target="_blank">
                                                        Solve <ExternalLink className="h-3 w-3" />
                                                    </a>
                                                </Button>
                                            </TableCell>
                                        </TableRow>
                                    ))}
                                </TableBody>
                            </Table>

                            {/* Pagination Controls */}
                            {!loading && problems.length > itemsPerPage && (
                                <div className="p-4 border-t border-slate-100 flex items-center justify-between bg-slate-50/50">
                                    <div className="text-sm text-slate-500">
                                        Showing <strong>{indexOfFirstItem + 1}-{Math.min(indexOfLastItem, problems.length)}</strong> of <strong>{problems.length}</strong>
                                    </div>
                                    <div className="flex gap-2">
                                        <Button
                                            variant="outline"
                                            size="sm"
                                            onClick={() => setCurrentPage(prev => Math.max(prev - 1, 1))}
                                            disabled={currentPage === 1}
                                            className="h-8 w-8 p-0"
                                        >
                                            {"<"}
                                        </Button>
                                        {Array.from({ length: Math.min(5, Math.ceil(problems.length / itemsPerPage)) }, (_, i) => {
                                            // Logic to show pages around current page could be added here, simplified for now
                                            let p = i + 1;
                                            if (currentPage > 3 && Math.ceil(problems.length / itemsPerPage) > 5) p = currentPage - 2 + i;
                                            if (p > Math.ceil(problems.length / itemsPerPage)) return null;

                                            return (
                                                <Button
                                                    key={p}
                                                    variant={currentPage === p ? "default" : "outline"}
                                                    size="sm"
                                                    onClick={() => setCurrentPage(p)}
                                                    className={`h-8 w-8 p-0 ${currentPage === p ? 'bg-[#FF5722] hover:bg-[#E64A19]' : ''}`}
                                                >
                                                    {p}
                                                </Button>
                                            );
                                        })}
                                        <Button
                                            variant="outline"
                                            size="sm"
                                            onClick={() => setCurrentPage(prev => Math.min(prev + 1, Math.ceil(problems.length / itemsPerPage)))}
                                            disabled={currentPage === Math.ceil(problems.length / itemsPerPage)}
                                            className="h-8 w-8 p-0"
                                        >
                                            {">"}
                                        </Button>
                                    </div>
                                </div>
                            )}
                        </div>
                    </div>
                )}

                {/* Topics View */}
                {view === 'topics' && (
                    <div className="space-y-6">
                        {/* Topics Header */}
                        <div className="bg-[#FF5722] -mx-4 md:-mx-8 px-4 md:px-8 py-8 text-white mb-6 rounded-xl shadow-sm mt-4">
                            <div className="container max-w-7xl">
                                <h1 className="text-3xl font-bold mb-1">Topics & Tags</h1>
                                <p className="text-orange-100 opacity-90 text-sm">Browse 70+ topics and practice problems by category</p>
                            </div>
                        </div>

                        {/* Stats Logic Row for Topics */}
                        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                            <div className="bg-white p-4 rounded-xl border border-slate-100 shadow-sm flex flex-col items-center justify-center text-center">
                                <span className="text-2xl font-bold text-[#FF5722]">{topics.length}</span>
                                <span className="text-xs text-slate-500 font-semibold">Topics</span>
                            </div>
                            <div className="bg-white p-4 rounded-xl border border-slate-100 shadow-sm flex flex-col items-center justify-center text-center">
                                <span className="text-2xl font-bold text-[#FF5722]">{problems.length || 5471}</span>
                                <span className="text-xs text-slate-500 font-semibold">Problems</span>
                            </div>
                            <div className="bg-white p-4 rounded-xl border border-slate-100 shadow-sm flex flex-col items-center justify-center text-center">
                                <span className="text-2xl font-bold text-green-600">{(topics as any[]).filter(t => t.level === 'Beginner').length}</span>
                                <span className="text-xs text-slate-500 font-semibold">Beginner</span>
                            </div>
                            <div className="bg-white p-4 rounded-xl border border-slate-100 shadow-sm flex flex-col items-center justify-center text-center">
                                <span className="text-2xl font-bold text-red-600">{(topics as any[]).filter(t => t.level === 'Advanced').length}</span>
                                <span className="text-xs text-slate-500 font-semibold">Advanced</span>
                            </div>
                        </div>

                        {/* Filters */}
                        <div className="bg-white p-2 rounded-lg border border-slate-200 inline-flex items-center gap-2">
                            <span className="text-sm font-bold ml-2 mr-2 flex items-center gap-1"><Target size={14} className="text-[#FF5722]" /> Browse by difficulty</span>
                            {['All Topics', 'Beginner', 'Intermediate', 'Advanced'].map((level) => (
                                <button
                                    key={level}
                                    onClick={() => setTopicDifficulty(level)}
                                    className={`px-3 py-1.5 rounded-md text-xs font-medium transition-all ${topicDifficulty === level ? 'bg-slate-800 text-white' : 'text-slate-600 hover:bg-slate-100'}`}
                                >
                                    {level}
                                </button>
                            ))}
                        </div>

                        <h2 className="text-lg font-bold text-slate-800 flex items-center gap-2">
                            All Topics <span className="text-sm font-normal text-slate-500">({topics.filter(t => topicDifficulty === "All Topics" || (t as any).level === topicDifficulty).length})</span>
                        </h2>

                        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
                            {topics.filter(t => topicDifficulty === "All Topics" || (t as any).level === topicDifficulty).map((topic: any) => (
                                <div
                                    key={topic.name}
                                    onClick={() => { setSelectedTopic(topic.name); setView('questions'); setCurrentPage(1); }}
                                    className={`
                                        bg-white border rounded-lg p-4 cursor-pointer transition-all hover:shadow-md flex items-center justify-between group
                                        ${selectedTopic === topic.name ? 'border-[#FF5722] ring-1 ring-[#FF5722]' : 'hover:border-[#FF5722]'}
                                    `}
                                >
                                    <div>
                                        <div className="font-bold text-slate-800 group-hover:text-[#FF5722] transition-colors">{topic.name}</div>
                                        <div className="text-xs text-slate-500 mt-1">{topic.count} problems</div>
                                    </div>
                                    <Badge variant="outline" className={`
                                        text-[10px] px-1.5 py-0 border
                                        ${topic.level === 'Beginner' ? 'bg-green-50 text-green-700 border-green-200' : ''}
                                        ${topic.level === 'Intermediate' ? 'bg-blue-50 text-blue-700 border-blue-200' : ''}
                                        ${topic.level === 'Advanced' ? 'bg-orange-50 text-orange-700 border-orange-200' : ''}
                                    `}>
                                        {topic.level}
                                    </Badge>
                                </div>
                            ))}
                        </div>
                    </div>
                )}

                {/* Companies View */}
                {view === 'companies' && (
                    <div className="space-y-6">
                        {/* Companies Header */}
                        <div className="bg-[#FF5722] -mx-4 md:-mx-8 px-4 md:px-8 py-8 text-white mb-6 rounded-xl shadow-sm mt-4">
                            <div className="container max-w-7xl">
                                <h1 className="text-3xl font-bold mb-1">Companies & Interview Questions</h1>
                                <p className="text-orange-100 opacity-90 text-sm">Practice problems asked by {companiesList.length} top tech companies</p>
                            </div>
                        </div>

                        {/* Stats Row */}
                        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
                            <div className="bg-white p-4 rounded-xl border border-slate-100 shadow-sm flex flex-col items-center justify-center text-center py-6">
                                <span className="text-2xl font-bold text-[#FF5722]">{companiesList.length}</span>
                                <span className="text-xs text-slate-500 font-semibold mt-1">Companies</span>
                            </div>
                            <div className="bg-white p-4 rounded-xl border border-slate-100 shadow-sm flex flex-col items-center justify-center text-center py-6">
                                <span className="text-2xl font-bold text-[#FF5722]">{stats.total.toLocaleString()}</span>
                                <span className="text-xs text-slate-500 font-semibold mt-1">Problems</span>
                            </div>
                            <div className="bg-white p-4 rounded-xl border border-slate-100 shadow-sm flex flex-col items-center justify-center text-center py-6">
                                <span className="text-2xl font-bold text-green-600">
                                    {companiesList.filter(c => c.count > 10).length}
                                </span>
                                <span className="text-xs text-slate-500 font-semibold mt-1">Top Companies</span>
                            </div>
                            <div className="bg-white p-4 rounded-xl border border-slate-100 shadow-sm flex flex-col items-center justify-center text-center py-6">
                                <span className="text-2xl font-bold text-blue-600">
                                    {companiesList.length > 0 ? Math.round(stats.total / companiesList.length) : 0}
                                </span>
                                <span className="text-xs text-slate-500 font-semibold mt-1">Avg Questions</span>
                            </div>
                        </div>

                        {/* All Companies Grid */}
                        <div>
                            <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-6">
                                <h2 className="text-lg font-bold text-slate-800 flex items-center gap-2">
                                    All Companies <span className="text-sm font-normal text-slate-500">({filteredCompanies.length})</span>
                                </h2>
                                <div className="relative w-full md:w-72">
                                    <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400 h-4 w-4" />
                                    <Input
                                        placeholder="Search companies..."
                                        className="pl-10 bg-white"
                                        value={searchCompany}
                                        onChange={(e) => {
                                            setSearchCompany(e.target.value);
                                            setCompaniesPage(1); // Reset to page 1 on search
                                        }}
                                    />
                                </div>
                            </div>
                            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
                                {currentCompanies.map((company) => (
                                    <div
                                        key={company.name}
                                        onClick={() => { setSelectedCompany(company.name); setView('questions'); setCurrentPage(1); }}
                                        className="bg-white border border-slate-100 rounded-xl p-4 flex items-center gap-4 hover:shadow-md transition-all cursor-pointer group"
                                    >
                                        <div className="h-12 w-12 bg-gray-50 rounded-lg p-2 flex items-center justify-center">
                                            <img
                                                src={getCompanyLogo(company.name)}
                                                alt={company.name}
                                                className="w-full h-full object-contain"
                                                onError={(e) => (e.currentTarget.src = 'https://cdn-icons-png.flaticon.com/512/25/25231.png')}
                                            />
                                        </div>
                                        <div>
                                            <div className="font-bold text-slate-800 group-hover:text-[#FF5722] transition-colors">{company.name}</div>
                                            <div className="text-xs text-slate-500">{company.count} problems</div>
                                        </div>
                                    </div>
                                ))}
                            </div>

                            {/* Companies Pagination */}
                            {filteredCompanies.length > companiesPerPage && (
                                <div className="flex justify-center mt-8 gap-2">
                                    <Button
                                        variant="outline"
                                        size="sm"
                                        onClick={() => setCompaniesPage(prev => Math.max(prev - 1, 1))}
                                        disabled={companiesPage === 1}
                                        className="h-8 w-8 p-0"
                                    >
                                        {"<"}
                                    </Button>
                                    <div className="flex items-center gap-2">
                                        <span className="text-sm text-slate-600">Page {companiesPage} of {Math.ceil(filteredCompanies.length / companiesPerPage)}</span>
                                    </div>
                                    <Button
                                        variant="outline"
                                        size="sm"
                                        onClick={() => setCompaniesPage(prev => Math.min(prev + 1, Math.ceil(filteredCompanies.length / companiesPerPage)))}
                                        disabled={companiesPage === Math.ceil(filteredCompanies.length / companiesPerPage)}
                                        className="h-8 w-8 p-0"
                                    >
                                        {">"}
                                    </Button>
                                </div>
                            )}
                        </div>
                    </div>
                )}

                {/* Sheets View */}
                {
                    view === 'sheets' && (
                        <div className="space-y-6">
                            {/* Sheets Header */}
                            <div className="bg-[#FF5722] -mx-4 md:-mx-8 px-4 md:px-8 py-8 text-white mb-6 rounded-xl shadow-sm mt-4 flex flex-col md:flex-row justify-between items-center gap-4">
                                <div>
                                    <h1 className="text-3xl font-bold mb-1">Study Sheets</h1>
                                    <p className="text-orange-100 opacity-90 text-sm">Explore {sheets.length} curated problem collections with 26+ coding problems</p>
                                </div>
                                <Link href="/learning/dsa/create-sheet">
                                    <Button className="bg-white text-[#FF5722] hover:bg-orange-50 font-bold border border-transparent shadow-sm">
                                        <Plus size={16} className="mr-2" /> Create Sheet
                                    </Button>
                                </Link>
                            </div>

                            {/* Stats Cards */}
                            <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
                                {[
                                    { label: 'Total Sheets', value: sheets.length, color: 'text-orange-500' },
                                    { label: 'Public', value: sheets.length, color: 'text-green-600' },
                                    { label: 'Total Problems', value: sheets.reduce((acc: any, s: any) => acc + (s.problem_count || 0), 0) || 26, color: 'text-blue-600' }
                                ].map((stat, i) => (
                                    <div key={i} className="bg-white p-4 rounded-xl border border-slate-200 shadow-sm flex flex-col items-center justify-center text-center">
                                        <span className={`text-2xl font-bold ${stat.color}`}>{stat.value}</span>
                                        <span className="text-xs text-slate-500 font-semibold mt-1">{stat.label}</span>
                                    </div>
                                ))}
                            </div>

                            {/* Browse Filter */}
                            <div className="bg-white p-4 rounded-xl border border-slate-200 shadow-sm flex flex-col md:flex-row items-center justify-between gap-4">
                                <div className="flex items-center gap-3">
                                    <div className="h-10 w-10 bg-slate-100 rounded-full flex items-center justify-center text-slate-500">
                                        <Filter size={18} />
                                    </div>
                                    <div>
                                        <h3 className="font-bold text-slate-800">Browse by Type</h3>
                                        <p className="text-xs text-slate-500">{sheets.length} sheets available</p>
                                    </div>
                                </div>
                                <div className="flex items-center gap-2 overflow-x-auto no-scrollbar w-full md:w-auto">
                                    <Button variant="outline" size="sm" className="gap-2 bg-slate-50 border-slate-200 text-slate-900 font-medium whitespace-nowrap">
                                        <Globe size={14} className="text-green-500" /> Public <Badge variant="secondary" className="ml-1 bg-white shadow-sm text-slate-900 border border-slate-200">{sheets.length}</Badge>
                                    </Button>
                                    <Button variant="outline" size="sm" className="gap-2 text-slate-600 whitespace-nowrap">
                                        <Users size={14} className="text-blue-500" /> Community <Badge variant="secondary" className="ml-1 bg-slate-100 text-slate-600">0</Badge>
                                    </Button>
                                </div>
                            </div>

                            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                                {sheets.map(sheet => (
                                    <SheetCard
                                        key={sheet.id}
                                        sheet={sheet}
                                        onClick={async () => {
                                            setLoading(true);
                                            try {
                                                const res = await fetch(`${API_URL}/dsa/sheets/${sheet.slug}`);
                                                if (res.ok) {
                                                    const fullSheet = await res.json();
                                                    if (fullSheet.problems) {
                                                        setProblems(fullSheet.problems);
                                                        setFilteredTotal(fullSheet.problems.length);
                                                        setSelectedSheetData(fullSheet); // Save full sheet data
                                                        setIsFollowing(false); // Reset follow state
                                                        setView('sheet-detail'); // Switch to rich detail view
                                                    }
                                                }
                                            } catch (err) { console.error(err); }
                                            setLoading(false);
                                        }}
                                    />
                                ))}
                            </div>

                            {sheets.length === 0 && !loading && (
                                <div className="text-center py-12 bg-white rounded-xl border border-dashed border-slate-300">
                                    <div className="flex justify-center mb-4">
                                        <div className="h-16 w-16 bg-orange-50 rounded-full flex items-center justify-center text-[#FF5722]">
                                            <BookOpen size={32} />
                                        </div>
                                    </div>
                                    <h3 className="text-lg font-bold text-slate-800 mb-1">No Sheets Found</h3>
                                    <p className="text-slate-500 mb-6">Be the first to create a study sheet!</p>
                                    <Link href="/learning/dsa/create-sheet">
                                        <Button variant="outline" className="border-[#FF5722] text-[#FF5722] hover:bg-orange-50">
                                            Create New Sheet
                                        </Button>
                                    </Link>
                                </div>
                            )}


                            <div className="mt-12 bg-white rounded-2xl border border-slate-200 p-8 shadow-sm">
                                <h3 className="text-xl font-bold text-slate-900 mb-4">Why Use Study Sheets?</h3>
                                <p className="text-slate-600 mb-8 leading-relaxed">
                                    Study sheets organize coding problems into focused collections that help you master specific topics and prepare for technical interviews. Whether you're a beginner learning the fundamentals or an experienced developer preparing for FAANG interviews, our curated sheets provide structured learning paths with carefully selected problems.
                                </p>

                                <h4 className="text-lg font-bold text-slate-900 mb-4">What You'll Find in Our Study Sheets</h4>
                                <ul className="space-y-3 mb-8">
                                    {[
                                        { title: "Curated Problem Sets", desc: "Hand-picked problems organized by topic and difficulty" },
                                        { title: "Progress Tracking", desc: "Monitor your completion and identify weak areas" },
                                        { title: "Interview Preparation", desc: "Company-specific and role-based problem collections" },
                                        { title: "Community Driven", desc: "User-created sheets for specialized learning paths" },
                                        { title: "Official Collections", desc: "Expert-curated sheets from our team" },
                                        { title: "Flexible Learning", desc: "Study at your own pace with no time constraints" }
                                    ].map((item, idx) => (
                                        <li key={idx} className="flex items-start gap-2 text-slate-700">
                                            <span className="mt-1.5 h-1.5 w-1.5 rounded-full bg-[#FF5722] flex-shrink-0" />
                                            <span>
                                                <strong className="font-semibold text-slate-900">{item.title}:</strong> {item.desc}
                                            </span>
                                        </li>
                                    ))}
                                </ul>

                                <h4 className="text-lg font-bold text-slate-900 mb-4">Types of Study Sheets</h4>
                                <p className="text-slate-600 leading-relaxed">
                                    Browse through our extensive collection of study sheets: from beginner-friendly arrays and strings to advanced topics like dynamic programming, graphs, and system design. Our official sheets are created by industry experts, while community sheets offer unique perspectives and specialized content created by fellow learners and professionals.
                                </p>
                            </div>
                        </div>
                    )}

                {/* Sheet Detail View */}
                {
                    view === 'sheet-detail' && selectedSheetData && (
                        <div className="space-y-6">
                            {/* Breadcrumbs and Header */}
                            <div className="flex items-center gap-2 text-sm text-slate-500 mb-2">
                                <span className="cursor-pointer hover:text-[#FF5722]" onClick={() => setView('dashboard')}>DSA Corner</span>
                                <ChevronRight size={14} />
                                <span className="cursor-pointer hover:text-[#FF5722]" onClick={() => setView('sheets')}>Study Sheets</span>
                                <ChevronRight size={14} />
                                <span className="font-semibold text-slate-800">{selectedSheetData.title}</span>
                            </div>

                            <div className="flex flex-col lg:flex-row gap-6">
                                {/* Left Main Content */}
                                <div className="flex-1">
                                    {/* Sheet Header Card */}
                                    <div className="bg-white rounded-2xl p-8 border border-slate-200 mb-6 relative overflow-hidden">
                                        <div className="absolute top-0 right-0 w-64 h-64 bg-slate-50 rounded-full translate-x-1/3 -translate-y-1/3 z-0"></div>
                                        <div className="relative z-10">
                                            <div className="flex items-center gap-4 mb-4">
                                                <div className="bg-[#FF5722] p-3 rounded-xl text-white shadow-lg shadow-orange-200">
                                                    <BookOpen size={28} />
                                                </div>
                                                <h1 className="text-3xl font-bold text-slate-800 tracking-tight">{selectedSheetData.title}</h1>
                                            </div>

                                            <p className="text-slate-500 mb-6 max-w-2xl">{selectedSheetData.description || "A curated list of problems to master this topic."}</p>

                                            <div className="flex flex-wrap items-center gap-4 mb-6">
                                                <div className="flex items-center gap-2">
                                                    <div className="bg-indigo-100 text-indigo-700 p-1.5 rounded-full">
                                                        <span className="font-bold text-xs uppercase px-1">ID</span>
                                                    </div>
                                                    <span className="font-medium text-slate-700">TalentID Official</span>
                                                </div>
                                                <div className="h-4 w-px bg-slate-300"></div>
                                                <div className="flex items-center gap-1.5 text-slate-600">
                                                    <span className="font-bold">{problems.length}</span> problems
                                                </div>
                                                <div className="h-4 w-px bg-slate-300"></div>
                                                <div className="flex items-center gap-2">
                                                    <Badge className="bg-purple-100 text-purple-700 hover:bg-purple-200 border-none">Community</Badge>
                                                    <Badge className="bg-green-100 text-green-700 hover:bg-green-200 border-none">Public</Badge>
                                                </div>
                                            </div>

                                            <div className="flex gap-3">
                                                <Button
                                                    className={`${isFollowing ? 'bg-[#FF5722] hover:bg-[#F4511E]' : 'bg-white border border-[#FF5722] text-[#FF5722] hover:bg-orange-50'} transition-all duration-200 min-w-[120px]`}
                                                    onClick={() => setIsFollowing(!isFollowing)}
                                                >
                                                    {isFollowing ? (
                                                        <>
                                                            <CheckCircle className="mr-2 h-4 w-4" /> Following
                                                        </>
                                                    ) : (
                                                        <>
                                                            <span className="mr-2 text-lg">★</span> Follow
                                                        </>
                                                    )}
                                                </Button>
                                                <Button variant="outline" className="border-slate-300 text-slate-700">
                                                    Clone
                                                </Button>
                                                <Button variant="outline" className="border-slate-300 text-slate-700">
                                                    Share
                                                </Button>
                                            </div>
                                        </div>
                                    </div>

                                    {/* Filter Tags Mock */}
                                    <div className="flex gap-2 mb-6">
                                        <span className="text-sm text-slate-400 font-medium py-1">Tags:</span>
                                        {selectedSheetData.tags && selectedSheetData.tags.map(tag => (
                                            <Badge key={tag} variant="outline" className="text-slate-600 bg-white hover:bg-slate-50 cursor-pointer">
                                                {tag}
                                            </Badge>
                                        ))}
                                    </div>

                                    {/* Problems Table Reuse */}
                                    <div className="bg-white rounded-xl border border-slate-200 overflow-hidden shadow-sm">
                                        <Table>
                                            <TableHeader className="bg-slate-50">
                                                <TableRow>
                                                    <TableHead className="w-[50px]">Status</TableHead>
                                                    <TableHead>Title</TableHead>
                                                    <TableHead>Video</TableHead>
                                                    <TableHead>Difficulty</TableHead>
                                                    <TableHead>Companies</TableHead>
                                                    <TableHead>Topics</TableHead>
                                                    <TableHead className="text-right">Action</TableHead>
                                                </TableRow>
                                            </TableHeader>
                                            <TableBody>
                                                {currentProblems.map((prob) => (
                                                    <TableRow key={prob.slug} className="group hover:bg-slate-50">
                                                        <TableCell>
                                                            <CheckCircle className="h-4 w-4 text-slate-300" />
                                                        </TableCell>
                                                        <TableCell className="font-medium">
                                                            <div className="hover:text-[#FF5722] hover:underline flex items-center gap-2 cursor-pointer">
                                                                {prob.title}
                                                            </div>
                                                        </TableCell>
                                                        <TableCell>
                                                            {prob.video_id ? <Video className="h-5 w-5 text-red-500" /> : <div className="opacity-20"><Video className="h-5 w-5" /></div>}
                                                        </TableCell>
                                                        <TableCell>
                                                            <Badge className={`${prob.difficulty === 'Easy' ? 'bg-green-100 text-green-700' : prob.difficulty === 'Medium' ? 'bg-yellow-100 text-yellow-700' : 'bg-red-100 text-red-700'} border-none`}>
                                                                {prob.difficulty}
                                                            </Badge>
                                                        </TableCell>
                                                        <TableCell className="text-xs text-slate-500 max-w-[150px] truncate">
                                                            {prob.companies && prob.companies.slice(0, 2).join(', ')}{prob.companies && prob.companies.length > 2 && ' +'}
                                                        </TableCell>
                                                        <TableCell className="text-xs text-slate-500 max-w-[150px] truncate">
                                                            {prob.tags && prob.tags.slice(0, 2).join(', ')}
                                                        </TableCell>
                                                        <TableCell className="text-right">
                                                            <Button size="sm" variant="ghost" className="h-8 text-[#FF5722] hover:text-[#F4511E] hover:bg-orange-50">Solve</Button>
                                                        </TableCell>
                                                    </TableRow>
                                                ))}
                                            </TableBody>
                                        </Table>
                                    </div>
                                </div>

                                {/* Right Sidebar */}
                                <div className="w-full lg:w-80">
                                    <div className="bg-white rounded-xl border border-slate-200 p-6 shadow-sm sticky top-6">
                                        <div className="flex justify-between items-center mb-4">
                                            <h3 className="font-bold text-slate-800">Your Progress</h3>
                                            <span className="text-[#FF5722] font-bold text-lg">0%</span>
                                        </div>

                                        <div className="w-full bg-slate-100 rounded-full h-2 mb-6">
                                            <div className="bg-[#FF5722] h-2 rounded-full w-0"></div>
                                        </div>

                                        <div className="grid grid-cols-3 gap-2 text-center mb-6">
                                            <div className="p-2 bg-slate-50 rounded-lg">
                                                <div className="text-lg font-bold text-green-600">0</div>
                                                <div className="text-[10px] uppercase text-slate-500 font-semibold">Solved</div>
                                            </div>
                                            <div className="p-2 bg-slate-50 rounded-lg">
                                                <div className="text-lg font-bold text-slate-700">0</div>
                                                <div className="text-[10px] uppercase text-slate-500 font-semibold">Attempted</div>
                                            </div>
                                            <div className="p-2 bg-slate-50 rounded-lg">
                                                <div className="text-lg font-bold text-slate-400">{problems.length}</div>
                                                <div className="text-[10px] uppercase text-slate-500 font-semibold">Remaining</div>
                                            </div>
                                        </div>

                                        <div className="space-y-3">
                                            <div className="flex items-center justify-between text-sm">
                                                <div className="flex items-center gap-2">
                                                    <span className="w-2 h-2 rounded-full bg-green-500"></span>
                                                    <span className="text-slate-600">Easy</span>
                                                </div>
                                                <span className="font-medium text-slate-800">
                                                    {problems.filter(p => p.difficulty === 'Easy').length}
                                                </span>
                                            </div>
                                            <div className="flex items-center justify-between text-sm">
                                                <div className="flex items-center gap-2">
                                                    <span className="w-2 h-2 rounded-full bg-yellow-500"></span>
                                                    <span className="text-slate-600">Medium</span>
                                                </div>
                                                <span className="font-medium text-slate-800">
                                                    {problems.filter(p => p.difficulty === 'Medium').length}
                                                </span>
                                            </div>
                                            <div className="flex items-center justify-between text-sm">
                                                <div className="flex items-center gap-2">
                                                    <span className="w-2 h-2 rounded-full bg-red-500"></span>
                                                    <span className="text-slate-600">Hard</span>
                                                </div>
                                                <span className="font-medium text-slate-800">
                                                    {problems.filter(p => p.difficulty === 'Hard').length}
                                                </span>
                                            </div>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </div>
                    )
                }

            </div >
        </div >
    );
}
