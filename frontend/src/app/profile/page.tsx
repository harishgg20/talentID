
"use client";

import { useEffect, useState } from "react";
import { Card, CardContent } from "@/components/ui/card";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Briefcase, Calendar, Clock, User, FileText, Code, GraduationCap, Award, Heart, Shield, Bookmark, Bell } from "lucide-react";
import { API_URL } from "@/lib/config";
import { useRouter } from "next/navigation";
import ProjectsTab from "@/components/profile/ProjectsTab";
import EducationTab from "@/components/profile/EducationTab";
import ExperienceTab from "@/components/profile/ExperienceTab";
import CertificationsTab from "@/components/profile/CertificationsTab";
import SkillsTab from "@/components/profile/SkillsTab";
import HobbiesTab from "@/components/profile/HobbiesTab";
import SecurityTab from "@/components/profile/SecurityTab";
import SavedJobsTab from "@/components/profile/SavedJobsTab";
import JobAlertsTab from "@/components/profile/JobAlertsTab";
import PersonalInfoTab from "@/components/profile/PersonalInfoTab";
import ResumeTab from "@/components/profile/ResumeTab";

interface UserProfile {
    id: number;
    name: string;
    email: string;
    avatar?: string;
    phone?: string;
    jobs_applied: number;
    joined_at: string;
    jobs_saved?: number;
    resume_url?: string;
    resume_name?: string;
}

export default function ProfilePage() {
    const [user, setUser] = useState<UserProfile | null>(null);
    const [loading, setLoading] = useState(true);
    const router = useRouter();

    useEffect(() => {
        const fetchProfile = async () => {
            const token = localStorage.getItem('token');
            if (!token) {
                router.push('/login');
                return;
            }

            try {
                const res = await fetch(`${API_URL}/auth/me`, {
                    headers: { Authorization: `Bearer ${token}` }
                });

                if (res.ok) {
                    const data = await res.json();
                    setUser(data);
                } else {
                    router.push('/login');
                }
            } catch (error) {
                console.error("Failed to fetch profile", error);
            } finally {
                setLoading(false);
            }
        };

        fetchProfile();
    }, [router]);

    if (loading) {
        return <div className="min-h-screen bg-slate-50 flex items-center justify-center">Loading...</div>;
    }

    if (!user) return null;

    const initials = user.name.split(' ').map(n => n[0]).join('').substring(0, 2).toUpperCase();
    const joinDate = user.joined_at ? new Date(user.joined_at).toLocaleDateString('en-US', { month: 'short', year: 'numeric' }) : 'N/A';

    return (
        <div className="min-h-[calc(100vh-64px)] bg-slate-50 p-6 md:p-8">
            <div className="max-w-6xl mx-auto space-y-6">

                {/* Header */}
                <div className="flex items-center gap-2 mb-6 text-slate-800">
                    <User size={20} />
                    <h1 className="text-2xl font-bold">Profile</h1>
                </div>

                <Tabs defaultValue="overview" className="space-y-6">
                    <TabsList className="bg-white p-1 border border-slate-200 rounded-lg w-full md:w-auto overflow-x-auto flex justify-start h-auto scrollbar-hide">
                        <TabsTrigger value="overview" className="data-[state=active]:bg-[#FF5722] data-[state=active]:text-white px-6 py-2 rounded-md transition-all gap-2">
                            <User size={16} /> Overview
                        </TabsTrigger>
                        <TabsTrigger value="personal" className="data-[state=active]:bg-[#FF5722] data-[state=active]:text-white px-6 py-2 rounded-md transition-all gap-2 text-slate-500">
                            <User size={16} /> Personal Info
                        </TabsTrigger>
                        <TabsTrigger value="projects" className="data-[state=active]:bg-[#FF5722] data-[state=active]:text-white px-6 py-2 rounded-md transition-all gap-2 text-slate-500">
                            <Code size={16} /> Projects
                        </TabsTrigger>
                        <TabsTrigger value="education" className="data-[state=active]:bg-[#FF5722] data-[state=active]:text-white px-6 py-2 rounded-md transition-all gap-2 text-slate-500">
                            <GraduationCap size={16} /> Education
                        </TabsTrigger>
                        <TabsTrigger value="experience" className="data-[state=active]:bg-[#FF5722] data-[state=active]:text-white px-6 py-2 rounded-md transition-all gap-2 text-slate-500">
                            <Briefcase size={16} /> Experience
                        </TabsTrigger>
                        <TabsTrigger value="certifications" className="data-[state=active]:bg-[#FF5722] data-[state=active]:text-white px-6 py-2 rounded-md transition-all gap-2 text-slate-500">
                            <Award size={16} /> Certifications
                        </TabsTrigger>
                        <TabsTrigger value="skills" className="data-[state=active]:bg-[#FF5722] data-[state=active]:text-white px-6 py-2 rounded-md transition-all gap-2 text-slate-500">
                            <Code size={16} /> Skills
                        </TabsTrigger>
                        <TabsTrigger value="hobbies" className="data-[state=active]:bg-[#FF5722] data-[state=active]:text-white px-6 py-2 rounded-md transition-all gap-2 text-slate-500">
                            <Heart size={16} /> Hobbies
                        </TabsTrigger>
                        <TabsTrigger value="resume" className="data-[state=active]:bg-[#FF5722] data-[state=active]:text-white px-6 py-2 rounded-md transition-all gap-2 text-slate-500">
                            <FileText size={16} /> Resume
                        </TabsTrigger>
                        <TabsTrigger value="saved-jobs" className="data-[state=active]:bg-[#FF5722] data-[state=active]:text-white px-6 py-2 rounded-md transition-all gap-2 text-slate-500">
                            <Bookmark size={16} /> Saved Jobs
                        </TabsTrigger>
                        <TabsTrigger value="job-alerts" className="data-[state=active]:bg-[#FF5722] data-[state=active]:text-white px-6 py-2 rounded-md transition-all gap-2 text-slate-500">
                            <Bell size={16} /> Job Alerts
                        </TabsTrigger>
                        <TabsTrigger value="security" className="data-[state=active]:bg-[#FF5722] data-[state=active]:text-white px-6 py-2 rounded-md transition-all gap-2 text-slate-500">
                            <Shield size={16} /> Security
                        </TabsTrigger>
                    </TabsList>



                    <TabsContent value="overview" className="animate-in fade-in-50 duration-500 space-y-6">
                        <div className="bg-white rounded-xl shadow-sm border border-slate-200 overflow-hidden">
                            {/* Orange Gradient Header */}
                            <div className="h-32 bg-[#FF5722] relative"></div>

                            <div className="px-8 pb-8">
                                <div className="flex flex-col md:flex-row gap-6 relative">
                                    {/* Avatar */}
                                    <div className="-mt-12 flex-shrink-0">
                                        <Avatar className="w-32 h-32 border-4 border-white shadow-md rounded-xl text-4xl">
                                            <AvatarImage src={user.avatar} />
                                            <AvatarFallback className="bg-[#FF5722] text-white rounded-xl font-bold">{initials}</AvatarFallback>
                                        </Avatar>
                                    </div>

                                    {/* User Info */}
                                    <div className="pt-2">
                                        <h2 className="text-2xl font-bold text-slate-900">{user.name}</h2>
                                        <div className="flex flex-wrap gap-4 text-sm text-slate-500 mt-1">
                                            <span className="flex items-center gap-1">{user.email}</span>
                                            {user.phone && <span className="flex items-center gap-1">| {user.phone}</span>}
                                        </div>
                                    </div>
                                </div>

                                {/* Stats Cards */}
                                <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mt-8">
                                    <Card className="border border-slate-200 shadow-none bg-slate-50/50">
                                        <CardContent className="p-4 flex items-center gap-4">
                                            <div className="w-10 h-10 rounded-lg bg-orange-100 text-[#FF5722] flex items-center justify-center">
                                                <Briefcase size={20} />
                                            </div>
                                            <div>
                                                <div className="text-2xl font-bold text-slate-900">{user.jobs_applied}</div>
                                                <div className="text-xs text-slate-500 font-medium uppercase">Jobs Applied</div>
                                            </div>
                                        </CardContent>
                                    </Card>

                                    <Card className="border border-slate-200 shadow-none bg-slate-50/50">
                                        <CardContent className="p-4 flex items-center gap-4">
                                            <div className="w-10 h-10 rounded-lg bg-blue-100 text-blue-600 flex items-center justify-center">
                                                <Calendar size={20} />
                                            </div>
                                            <div>
                                                <div className="text-2xl font-bold text-slate-900">{joinDate}</div>
                                                <div className="text-xs text-slate-500 font-medium uppercase">Joined</div>
                                            </div>
                                        </CardContent>
                                    </Card>

                                    <Card className="border border-slate-200 shadow-none bg-slate-50/50">
                                        <CardContent className="p-4 flex items-center gap-4">
                                            <div className="w-10 h-10 rounded-lg bg-green-100 text-green-600 flex items-center justify-center">
                                                <Bookmark size={20} />
                                            </div>
                                            <div>
                                                <div className="text-2xl font-bold text-slate-900">{user.jobs_saved || 0}</div>
                                                <div className="text-xs text-slate-500 font-medium uppercase">Jobs Saved</div>
                                            </div>
                                        </CardContent>
                                    </Card>
                                </div>
                            </div>
                        </div>

                        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                            <div className="space-y-6">
                                <ProjectsTab readOnly={true} />
                                <EducationTab readOnly={true} />
                            </div>
                            <div className="space-y-6">
                                <ExperienceTab readOnly={true} />
                                <SkillsTab readOnly={true} />
                            </div>
                        </div>
                    </TabsContent>

                    <TabsContent value="personal" className="animate-in fade-in-50 duration-500">
                        <PersonalInfoTab user={user} />
                    </TabsContent>

                    <TabsContent value="projects" className="animate-in fade-in-50 duration-500">
                        <ProjectsTab />
                    </TabsContent>

                    <TabsContent value="education" className="animate-in fade-in-50 duration-500">
                        <EducationTab />
                    </TabsContent>

                    <TabsContent value="experience" className="animate-in fade-in-50 duration-500">
                        <ExperienceTab />
                    </TabsContent>

                    <TabsContent value="certifications" className="animate-in fade-in-50 duration-500">
                        <CertificationsTab />
                    </TabsContent>

                    <TabsContent value="skills" className="animate-in fade-in-50 duration-500">
                        <SkillsTab />
                    </TabsContent>
                    <TabsContent value="hobbies" className="animate-in fade-in-50 duration-500">
                        <HobbiesTab />
                    </TabsContent>

                    <TabsContent value="security" className="animate-in fade-in-50 duration-500">
                        <SecurityTab />
                    </TabsContent>

                    <TabsContent value="resume" className="animate-in fade-in-50 duration-500">
                        <ResumeTab
                            currentResumeUrl={user.resume_url}
                            currentResumeName={user.resume_name}
                            onUpdate={() => window.location.reload()} // Simple reload to refresh user data for now
                        />
                    </TabsContent>

                    <TabsContent value="saved-jobs" className="animate-in fade-in-50 duration-500">
                        <SavedJobsTab />
                    </TabsContent>

                    <TabsContent value="job-alerts" className="animate-in fade-in-50 duration-500">
                        <JobAlertsTab />
                    </TabsContent>

                </Tabs>
            </div>
        </div>
    );
}
