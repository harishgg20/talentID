
"use client";

import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { ClipboardCheck, BellRing } from "lucide-react";

export default function AssessmentsPage() {
    return (
        <div className="min-h-screen bg-slate-50 flex items-center justify-center p-4">
            <div className="text-center max-w-md">
                <div className="h-24 w-24 bg-blue-100 rounded-full flex items-center justify-center mx-auto mb-6 text-blue-600">
                    <ClipboardCheck size={48} />
                </div>
                <Badge className="mb-4 bg-blue-600 hover:bg-blue-700">Coming Soon</Badge>
                <h1 className="text-3xl font-bold text-slate-900 mb-2">Job Ready Assessments</h1>
                <p className="text-slate-500 mb-8">
                    Test your skills with our industry-standard assessments.
                    Get certified and showcase your readiness to recruiters.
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
