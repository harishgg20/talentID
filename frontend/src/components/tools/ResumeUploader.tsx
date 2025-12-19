
"use client";

import { useState, useCallback } from "react";
import { Upload, FileText, CheckCircle2, AlertCircle, Loader2 } from "lucide-react";
import { useDropzone } from "react-dropzone";
import { cn } from "@/lib/utils";
import { Button } from "@/components/ui/button";

interface ResumeUploaderProps {
    onAnalysisComplete: (data: any) => void;
}

export function ResumeUploader({ onAnalysisComplete }: ResumeUploaderProps) {
    const [file, setFile] = useState<File | null>(null);
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState<string | null>(null);

    const onDrop = useCallback((acceptedFiles: File[]) => {
        const selectedFile = acceptedFiles[0];
        if (selectedFile?.type !== "application/pdf") {
            setError("Only PDF files are allowed");
            return;
        }
        setFile(selectedFile);
        setError(null);
    }, []);

    const { getRootProps, getInputProps, isDragActive } = useDropzone({
        onDrop,
        maxFiles: 1,
        accept: { 'application/pdf': ['.pdf'] }
    });

    const handleAnalyze = async () => {
        if (!file) return;

        setLoading(true);
        setError(null);

        const formData = new FormData();
        formData.append("resume", file);

        try {
            // Updated endpoint to match tool routes
            const res = await fetch("http://localhost:5000/api/tools/resume/analyze", {
                method: "POST",
                body: formData,
            });

            if (!res.ok) {
                const errData = await res.json();
                throw new Error(errData.message || "Analysis failed");
            }

            const data = await res.json();
            onAnalysisComplete(data);
        } catch (err: any) {
            setError(err.message || "Something went wrong.");
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="w-full max-w-xl mx-auto space-y-6">
            <div
                {...getRootProps()}
                className={cn(
                    "border-2 border-dashed rounded-xl p-10 text-center cursor-pointer transition-all",
                    isDragActive ? "border-[#FF5722] bg-orange-50" : "border-slate-200 hover:border-[#FF5722] hover:bg-slate-50",
                    file ? "bg-white border-[#FF5722]" : "bg-white"
                )}
            >
                <input {...getInputProps()} />

                {file ? (
                    <div className="flex flex-col items-center">
                        <FileText className="h-12 w-12 text-[#FF5722] mb-4" />
                        <p className="text-lg font-medium text-slate-900">{file.name}</p>
                        <p className="text-sm text-slate-500 mb-4">{(file.size / 1024 / 1024).toFixed(2)} MB</p>
                        <Button
                            variant="outline"
                            size="sm"
                            onClick={(e) => { e.stopPropagation(); setFile(null); }}
                            className="text-red-500 hover:text-red-700 hover:bg-red-50"
                        >
                            Remove File
                        </Button>
                    </div>
                ) : (
                    <div className="flex flex-col items-center">
                        <div className="h-16 w-16 bg-orange-100 rounded-full flex items-center justify-center mb-6">
                            <Upload className="h-8 w-8 text-[#FF5722]" />
                        </div>
                        <h3 className="text-lg font-bold text-slate-900 mb-2">Upload your Resume</h3>
                        <p className="text-slate-500 max-w-xs mx-auto mb-6">
                            Drag & drop your PDF file here, or click to browse files.
                        </p>
                        <p className="text-xs text-slate-400 font-medium bg-slate-100 px-3 py-1 rounded-full inline-block">
                            PDF Supported (Max 5MB)
                        </p>
                    </div>
                )}
            </div>

            {error && (
                <div className="bg-red-50 text-red-600 p-4 rounded-lg flex items-center gap-2 text-sm">
                    <AlertCircle className="h-4 w-4" /> {error}
                </div>
            )}

            <Button
                onClick={handleAnalyze}
                className="w-full h-12 text-lg bg-[#FF5722] hover:bg-[#F4511E] shadow-lg shadow-orange-200"
                disabled={!file || loading}
            >
                {loading ? (
                    <>
                        <Loader2 className="mr-2 h-5 w-5 animate-spin" /> Analyzing with Gemini AI...
                    </>
                ) : "Analyze My Resume"}
            </Button>
        </div>
    );
}
