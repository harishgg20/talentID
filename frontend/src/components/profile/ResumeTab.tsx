
"use client";

import { useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Upload, FileText, X } from "lucide-react";
import { API_URL } from "@/lib/config";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";

interface ResumeTabProps {
    currentResumeUrl?: string;
    currentResumeName?: string;
    onUpdate?: () => void;
}

export default function ResumeTab({ currentResumeUrl, currentResumeName, onUpdate }: ResumeTabProps) {
    const [uploading, setUploading] = useState(false);
    const [file, setFile] = useState<File | null>(null);

    const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        if (e.target.files && e.target.files[0]) {
            setFile(e.target.files[0]);
        }
    };

    const handleUpload = async () => {
        if (!file) return;

        setUploading(true);
        const formData = new FormData();
        formData.append("resume", file);

        const token = localStorage.getItem('token');
        try {
            const res = await fetch(`${API_URL}/auth/upload-resume`, {
                method: "POST",
                headers: {
                    Authorization: `Bearer ${token}`
                },
                body: formData
            });

            if (res.ok) {
                if (onUpdate) onUpdate();
                setFile(null);
            } else {
                alert("Upload failed");
            }
        } catch (error) {
            console.error(error);
        } finally {
            setUploading(false);
        }
    };

    return (
        <div className="space-y-6">
            <h3 className="text-xl font-bold text-slate-800">My Resume</h3>

            <Card className="border border-slate-200">
                <CardContent className="p-8">
                    {currentResumeUrl ? (
                        <div className="flex flex-col items-center justify-center space-y-4">
                            <div className="h-16 w-16 bg-green-100 rounded-full flex items-center justify-center text-green-600">
                                <FileText size={32} />
                            </div>
                            <div className="text-center">
                                <h4 className="font-bold text-lg text-slate-900">Current Resume</h4>
                                <p className="text-slate-500">{currentResumeName || "resume.pdf"}</p>
                            </div>
                            <div className="flex gap-4">
                                <Button variant="outline" asChild>
                                    <a href={`${API_URL}${currentResumeUrl}`} target="_blank" rel="noopener noreferrer">View Resume</a>
                                </Button>
                                {/* Assuming re-upload replaces it, so 'Replace' is just 'Upload New' logic below */}
                            </div>
                            <div className="pt-4 border-t w-full mt-4">
                                <p className="text-center text-sm text-slate-500 mb-2">Want to update?</p>
                            </div>
                        </div>
                    ) : (
                        <div className="text-center space-y-4">
                            <div className="h-16 w-16 bg-slate-100 rounded-full flex items-center justify-center text-slate-400 mx-auto">
                                <Upload size={32} />
                            </div>
                            <p className="text-slate-500">No resume uploaded yet.</p>
                        </div>
                    )}

                    <div className="mt-4 max-w-sm mx-auto space-y-4">
                        <div className="grid w-full max-w-sm items-center gap-1.5">
                            <Label htmlFor="resume">Upload Resume (PDF)</Label>
                            <Input id="resume" type="file" accept=".pdf" onChange={handleFileChange} />
                        </div>
                        <Button
                            className="w-full bg-[#FF5722] hover:bg-[#F4511E] text-white"
                            disabled={!file || uploading}
                            onClick={handleUpload}
                        >
                            {uploading ? "Uploading..." : "Upload Resume"}
                        </Button>
                    </div>

                </CardContent>
            </Card>
        </div>
    );
}
