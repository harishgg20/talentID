
"use client";

import { useState } from "react";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { API_URL } from "@/lib/config";
import { Plus } from "lucide-react";

interface AddApplicationModalProps {
    onSuccess: () => void;
}

export function AddApplicationModal({ onSuccess }: AddApplicationModalProps) {
    const [open, setOpen] = useState(false);
    const [loading, setLoading] = useState(false);
    const [formData, setFormData] = useState({
        company_name: "",
        job_title: "",
        status: "Applied",
        location: "",
        source: "LinkedIn",
        external_link: "",
        notes: "",
        applied_at: new Date().toISOString().split('T')[0]
    });

    const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
        setFormData({ ...formData, [e.target.name]: e.target.value });
    };

    const handleSelectChange = (name: string, value: string) => {
        setFormData({ ...formData, [name]: value });
    };

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        setLoading(true);

        try {
            const token = localStorage.getItem('token');
            const res = await fetch(`${API_URL}/jobs/applications`, {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                    'Authorization': `Bearer ${token}`
                },
                body: JSON.stringify(formData)
            });

            if (res.ok) {
                setOpen(false);
                setFormData({
                    company_name: "",
                    job_title: "",
                    status: "Applied",
                    location: "",
                    source: "LinkedIn",
                    external_link: "",
                    notes: "",
                    applied_at: new Date().toISOString().split('T')[0]
                });
                onSuccess();
            } else {
                alert('Failed to add application');
            }
        } catch (error) {
            console.error(error);
        } finally {
            setLoading(false);
        }
    };

    return (
        <Dialog open={open} onOpenChange={setOpen}>
            <DialogTrigger asChild>
                <Button className="bg-[#FF5722] hover:bg-[#F4511E] text-white">
                    <Plus className="mr-2 h-4 w-4" /> Add Application
                </Button>
            </DialogTrigger>
            <DialogContent className="sm:max-w-[600px] p-6">
                <DialogHeader className="mb-4">
                    <DialogTitle className="text-2xl font-bold text-slate-800">Add New Job Application</DialogTitle>
                </DialogHeader>
                <form onSubmit={handleSubmit} className="space-y-4">

                    {/* Job Title */}
                    <div className="space-y-2">
                        <Label htmlFor="title" className="text-slate-700 font-semibold">Job Title *</Label>
                        <Input
                            id="title"
                            name="job_title"
                            value={formData.job_title}
                            onChange={handleChange}
                            required
                            placeholder="e.g. Senior Software Engineer"
                            className="h-11 border-slate-300"
                        />
                    </div>

                    {/* Company Name */}
                    <div className="space-y-2">
                        <Label htmlFor="company" className="text-slate-700 font-semibold">Company Name *</Label>
                        <Input
                            id="company"
                            name="company_name"
                            value={formData.company_name}
                            onChange={handleChange}
                            required
                            placeholder="e.g. Google"
                            className="h-11 border-slate-300"
                        />
                    </div>

                    {/* Job URL */}
                    <div className="space-y-2">
                        <Label htmlFor="link" className="text-slate-700 font-semibold">Job URL *</Label>
                        <Input
                            id="link"
                            name="external_link"
                            value={formData.external_link}
                            onChange={handleChange}
                            required
                            placeholder="https://..."
                            className="h-11 border-slate-300"
                        />
                    </div>

                    {/* Date & Status Row */}
                    <div className="grid grid-cols-2 gap-4">
                        <div className="space-y-2">
                            <Label className="text-slate-700 font-semibold">Application Date</Label>
                            <Input
                                type="date"
                                name="applied_at"
                                value={formData.applied_at}
                                onChange={handleChange}
                                className="h-11 border-slate-300"
                            />
                        </div>
                        <div className="space-y-2">
                            <Label className="text-slate-700 font-semibold">Status</Label>
                            <Select value={formData.status} onValueChange={(val) => handleSelectChange('status', val)}>
                                <SelectTrigger className="h-11 border-slate-300">
                                    <SelectValue />
                                </SelectTrigger>
                                <SelectContent>
                                    <SelectItem value="Applied">Applied</SelectItem>
                                    <SelectItem value="Interview">Interview</SelectItem>
                                    <SelectItem value="Assessment">Assessment</SelectItem>
                                    <SelectItem value="Offer">Offer</SelectItem>
                                    <SelectItem value="Rejected">Rejected</SelectItem>
                                </SelectContent>
                            </Select>
                        </div>
                    </div>

                    {/* Source */}
                    <div className="space-y-2">
                        <Label htmlFor="source" className="text-slate-700 font-semibold">Source</Label>
                        <Input
                            id="source"
                            name="source"
                            value={formData.source}
                            onChange={handleChange}
                            placeholder="e.g. LinkedIn, Referral"
                            className="h-11 border-slate-300"
                        />
                    </div>

                    {/* Notes */}
                    <div className="space-y-2">
                        <Label htmlFor="notes" className="text-slate-700 font-semibold">Notes</Label>
                        <Textarea
                            id="notes"
                            name="notes"
                            value={formData.notes}
                            onChange={handleChange}
                            placeholder="Add any additional notes..."
                            className="min-h-[100px] border-slate-300 resize-none"
                        />
                    </div>

                    {/* Footer Actions */}
                    <div className="flex justify-end gap-3 pt-4 border-t border-slate-100 mt-6">
                        <Button
                            type="button"
                            variant="outline"
                            onClick={() => setOpen(false)}
                            className="h-11 px-6 border-slate-300 text-slate-700 hover:bg-slate-50"
                        >
                            Cancel
                        </Button>
                        <Button
                            type="submit"
                            className="h-11 px-6 bg-[#FF9800] hover:bg-[#F57C00] text-white font-semibold"
                            disabled={loading}
                        >
                            {loading ? 'Adding...' : 'Add Application'}
                        </Button>
                    </div>
                </form>
            </DialogContent>
        </Dialog>
    );
}
