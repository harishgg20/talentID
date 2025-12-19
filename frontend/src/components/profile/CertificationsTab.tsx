
"use client";

import { useState } from "react";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import { Plus, Edit2, Trash2, Award, ExternalLink, CheckCircle } from "lucide-react";
import { API_URL } from "@/lib/config";

interface Certification {
    id: number;
    name: string;
    issuer: string;
    issue_date: string;
    expiry_date: string;
    credential_url: string;
}

export default function CertificationsTab() {
    const [certifications, setCertifications] = useState<Certification[]>([]);
    const [loading, setLoading] = useState(true);
    const [isOpen, setIsOpen] = useState(false);
    const [formData, setFormData] = useState({
        name: "",
        issuer: "",
        issue_date: "",
        expiry_date: "",
        credential_url: ""
    });

    // Fetch Certifications on mount
    useState(() => {
        const fetchCertifications = async () => {
            const token = localStorage.getItem('token');
            try {
                const res = await fetch(`${API_URL}/certifications`, {
                    headers: { Authorization: `Bearer ${token}` }
                });
                if (res.ok) {
                    const data = await res.json();
                    setCertifications(data);
                }
            } catch (error) {
                console.error(error);
            } finally {
                setLoading(false);
            }
        };
        fetchCertifications();
    });

    const handleSubmit = async () => {
        const token = localStorage.getItem('token');

        try {
            const res = await fetch(`${API_URL}/certifications`, {
                method: "POST",
                headers: {
                    "Content-Type": "application/json",
                    Authorization: `Bearer ${token}`
                },
                body: JSON.stringify(formData)
            });

            if (res.ok) {
                const newCert = await res.json();
                setCertifications([newCert, ...certifications]);
                setIsOpen(false);
                setFormData({ name: "", issuer: "", issue_date: "", expiry_date: "", credential_url: "" });
            }
        } catch (error) {
            console.error(error);
        }
    };

    return (
        <div className="space-y-6">
            <div className="flex justify-between items-center">
                <h3 className="text-xl font-bold text-slate-800">Certifications</h3>
                <Dialog open={isOpen} onOpenChange={setIsOpen}>
                    <DialogTrigger asChild>
                        <Button className="bg-[#FF5722] hover:bg-[#F4511E] text-white">
                            <Plus size={16} className="mr-2" /> Add Certification
                        </Button>
                    </DialogTrigger>
                    <DialogContent className="bg-white sm:max-w-xl border border-slate-200 shadow-xl">
                        <DialogHeader>
                            <DialogTitle className="text-xl font-bold text-slate-900">Add Certification</DialogTitle>
                        </DialogHeader>
                        <div className="space-y-4 py-4">
                            <div className="space-y-2">
                                <Label className="sr-only">Certification Name</Label>
                                <Input
                                    placeholder="e.g. AWS Certified Solutions Architect"
                                    className="bg-white border-slate-300"
                                    value={formData.name}
                                    onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                                />
                            </div>

                            <div className="space-y-2">
                                <Label className="sr-only">Issuing Organization</Label>
                                <Input
                                    placeholder="e.g. Amazon Web Services"
                                    className="bg-white border-slate-300"
                                    value={formData.issuer}
                                    onChange={(e) => setFormData({ ...formData, issuer: e.target.value })}
                                />
                            </div>

                            <div className="grid grid-cols-2 gap-4">
                                <div className="space-y-1">
                                    <Label className="text-xs text-slate-500">Issue Date</Label>
                                    <Input type="date" className="bg-white border-slate-300" value={formData.issue_date} onChange={(e) => setFormData({ ...formData, issue_date: e.target.value })} />
                                </div>
                                <div className="space-y-1">
                                    <Label className="text-xs text-slate-500">Expiration Date</Label>
                                    <Input type="date" className="bg-white border-slate-300" value={formData.expiry_date} onChange={(e) => setFormData({ ...formData, expiry_date: e.target.value })} />
                                </div>
                            </div>

                            <div className="space-y-2">
                                <Label className="sr-only">Credential URL</Label>
                                <Input
                                    placeholder="https://example.com/verify/credential"
                                    className="bg-white border-slate-300"
                                    value={formData.credential_url}
                                    onChange={(e) => setFormData({ ...formData, credential_url: e.target.value })}
                                />
                            </div>

                            <Button className="w-full bg-[#FF5722] hover:bg-[#F4511E] text-white mt-4" onClick={handleSubmit}>
                                Save Certification
                            </Button>
                        </div>
                    </DialogContent>
                </Dialog>
            </div>

            <div className="grid gap-4">
                {certifications.map((cert) => (
                    <Card key={cert.id} className="border border-slate-200 shadow-sm hover:shadow-md transition-shadow">
                        <CardContent className="p-6">
                            <div className="flex justify-between items-start mb-2">
                                <div>
                                    <h4 className="text-lg font-bold text-slate-900">{cert.name}</h4>
                                    <p className="text-sm font-medium text-slate-700">{cert.issuer}</p>
                                    <p className="text-xs text-slate-500 mt-1">
                                        Issued: {cert.issue_date && new Date(cert.issue_date).toLocaleDateString()}
                                        {cert.expiry_date && ` - Expires: ${new Date(cert.expiry_date).toLocaleDateString()}`}
                                    </p>
                                </div>
                                <div className="flex gap-2">
                                    <Button variant="ghost" size="sm" className="h-8 w-8 p-0 text-slate-400 hover:text-[#FF5722]"><Edit2 size={14} /></Button>
                                    <Button variant="ghost" size="sm" className="h-8 w-8 p-0 text-slate-400 hover:text-red-500"><Trash2 size={14} /></Button>
                                </div>
                            </div>

                            {cert.credential_url && (
                                <div className="mt-4 flex justify-end">
                                    <a href={cert.credential_url} target="_blank" className="flex items-center gap-1 text-[#FF5722] text-sm hover:underline font-medium">
                                        <CheckCircle size={14} /> Verify
                                    </a>
                                </div>
                            )}
                        </CardContent>
                    </Card>
                ))}
            </div>
        </div>
    );
}
