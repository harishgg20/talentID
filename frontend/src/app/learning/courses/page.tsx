
"use client";

import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Video, BellRing } from "lucide-react";

export default function VideoCoursesPage() {
    return (
        <div className="min-h-screen bg-slate-50 flex items-center justify-center p-4">
            <div className="text-center max-w-md">
                <div className="h-24 w-24 bg-orange-100 rounded-full flex items-center justify-center mx-auto mb-6 text-[#FF5722]">
                    <Video size={48} />
                </div>
                <Badge className="mb-4 bg-[#FF5722] hover:bg-[#F4511E]">Coming Soon</Badge>
                <h1 className="text-3xl font-bold text-slate-900 mb-2">Video Courses</h1>
                <p className="text-slate-500 mb-8">
                    We are producing high-quality video tutorials for full-stack development, DSA, and system design.
                    Stay tuned!
                </p>
                <div className="flex justify-center gap-4">
                    <Button variant="outline" className="gap-2">
                        <BellRing size={16} /> Notify Me
                    </Button>
                </div>
            </div>
        </div>
    );
}
