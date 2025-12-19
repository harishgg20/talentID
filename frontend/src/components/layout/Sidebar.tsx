"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { cn } from "@/lib/utils";
import { Button } from "@/components/ui/button";
import { ScrollArea } from "@/components/ui/scroll-area";

import {
    Home, User, Briefcase, GraduationCap, FileText,
    BookOpen, Video, Map, Shield,
    Layout, CheckSquare, Calculator, Mail,
    FileSearch, Send, Sparkles, Clock, Menu, ChevronLeft, ChevronRight
} from "lucide-react";

interface SidebarProps {
    isCollapsed: boolean;
    toggleSidebar: () => void;
}

export function Sidebar({ isCollapsed, toggleSidebar }: SidebarProps) {
    const pathname = usePathname();

    const sections = [
        {
            title: "",
            items: [
                { title: "Home", icon: Home, href: "/" },
                { title: "Profile", icon: User, href: "/profile" },
            ]
        },
        {
            title: "Jobs",
            items: [
                { title: "Jobs", icon: Briefcase, href: "/jobs" },
                { title: "Freshers Jobs", icon: Briefcase, href: "/jobs/freshers" },
                { title: "Internships", icon: Briefcase, href: "/jobs/internships" },
                { title: "DRDO Internships", icon: Sparkles, href: "/jobs/drdo" }, // detailed icon choice
            ]
        },
        {
            title: "Learning",
            items: [
                { title: "Articles", icon: FileText, href: "/learning/articles" },
                { title: "DSA Corner", icon: BookOpen, href: "/learning/dsa" },
                { title: "Roadmaps", icon: Map, href: "/learning/roadmaps" },
                { title: "Video Courses", icon: Video, href: "/learning/courses", badge: "Soon", badgeColor: "bg-orange-100 text-orange-600" },
                { title: "Job Ready Assessments", icon: CheckSquare, href: "/learning/assessments", badge: "Soon", badgeColor: "bg-orange-100 text-orange-600" },
            ]
        },
        {
            title: "Career Tools",
            items: [
                { title: "Jobs Tracker", icon: Layout, href: "/tools/tracker" },
                { title: "Resume Review", icon: FileSearch, href: "/tools/resume-review" },
                { title: "Income Tax Calculator", icon: Calculator, href: "/tools/tax-calculator" },
                { title: "Cover Letter", icon: FileText, href: "/tools/cover-letter", badge: "Plus+", badgeColor: "bg-[#FF5722] text-white" },
                { title: "ATS Hack", icon: Shield, href: "/tools/ats-hack", badge: "Plus+", badgeColor: "bg-[#FF5722] text-white" },
                { title: "Cold Mail", icon: Mail, href: "/tools/cold-mail", badge: "Plus+", badgeColor: "bg-[#FF5722] text-white" },
            ]
        }
    ];

    return (
        <aside
            className={cn(
                "bg-white border-r border-slate-200 fixed left-0 top-0 h-full overflow-y-auto hidden md:flex flex-col z-50 transition-all duration-300",
                isCollapsed ? "w-20" : "w-64"
            )}
        >
            {/* Logo Header matches the screenshot */}
            <div className={cn("p-4 border-b border-slate-100 flex items-center justify-between", isCollapsed && "justify-center p-2")}>
                <div className="flex items-center gap-3">
                    <div className="w-8 h-8 bg-[#FF5722] rounded-lg flex items-center justify-center text-white shrink-0">
                        <Sparkles size={18} fill="currentColor" />
                    </div>
                    {!isCollapsed && (
                        <div className="animate-in fade-in duration-300">
                            <h1 className="font-bold text-slate-900 text-lg leading-tight">Talentd</h1>
                            <p className="text-[10px] text-slate-500 font-medium">#1 Freshers Platform</p>
                        </div>
                    )}
                </div>
                {!isCollapsed && (
                    <button
                        onClick={toggleSidebar}
                        className="p-1.5 rounded-lg hover:bg-slate-100 text-slate-400 hover:text-slate-600 transition-colors"
                    >
                        <ChevronLeft size={20} />
                    </button>
                )}
            </div>

            {/* Collapsed Toggle Button (Centered if collapsed) */}
            {isCollapsed && (
                <div className="w-full flex justify-center py-2 border-b border-slate-100 mb-2">
                    <button
                        onClick={toggleSidebar}
                        className="p-1.5 rounded-lg hover:bg-slate-100 text-slate-400 hover:text-slate-600 transition-colors"
                    >
                        <ChevronRight size={20} />
                    </button>
                </div>
            )}

            <ScrollArea className="flex-1 py-4">
                <div className={cn("space-y-6", isCollapsed ? "px-2" : "px-3")}>
                    {sections.map((section, idx) => (
                        <div key={idx}>
                            {!isCollapsed && section.title && (
                                <h4 className="text-xs font-semibold text-slate-500 uppercase tracking-wider mb-2 px-3 mt-4 animate-in fade-in">
                                    {section.title}
                                </h4>
                            )}
                            <div className="space-y-0.5">
                                {section.items.map((item) => (
                                    <Link
                                        key={item.href}
                                        href={item.href}
                                        title={isCollapsed ? item.title : undefined}
                                        className={cn(
                                            "flex items-center rounded-md text-sm font-medium transition-colors",
                                            isCollapsed ? "justify-center p-2" : "justify-between px-3 py-2",
                                            pathname === item.href
                                                ? "bg-orange-50 text-[#FF5722]"
                                                : "text-slate-600 hover:bg-slate-50 hover:text-slate-900"
                                        )}
                                    >
                                        <div className="flex items-center gap-3">
                                            <item.icon size={18} className={cn(pathname === item.href ? "text-[#FF5722]" : "text-slate-400")} />
                                            {!isCollapsed && <span>{item.title}</span>}
                                        </div>
                                        {!isCollapsed && item.badge && (
                                            <span className={cn("text-[10px] px-1.5 py-0.5 rounded-full font-bold", item.badgeColor)}>
                                                {item.badge}
                                            </span>
                                        )}
                                        {/* Show dot indicator for badged items when collapsed */}
                                        {isCollapsed && item.badge && (
                                            <span className="absolute top-0 right-0 w-2 h-2 rounded-full bg-orange-500 translate-x-1/2 -translate-y-1/2" />
                                        )}
                                    </Link>
                                ))}
                            </div>
                        </div>
                    ))}
                </div>
            </ScrollArea>
        </aside>
    );
}
