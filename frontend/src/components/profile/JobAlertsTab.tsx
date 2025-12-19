
"use client";

import { useState, useEffect } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Trash2, Bell, Plus } from "lucide-react";
import { API_URL } from "@/lib/config";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog";

interface JobAlert {
    id: number;
    keywords: string;
    location: string;
    frequency: string;
    created_at: string;
}

export default function JobAlertsTab() {
    const [alerts, setAlerts] = useState<JobAlert[]>([]);
    const [loading, setLoading] = useState(true);
    const [isOpen, setIsOpen] = useState(false);
    const [formData, setFormData] = useState({
        keywords: "",
        location: "",
        frequency: "daily"
    });

    useEffect(() => {
        const fetchAlerts = async () => {
            const token = localStorage.getItem('token');
            try {
                const res = await fetch(`${API_URL}/job-alerts`, {
                    headers: { Authorization: `Bearer ${token}` }
                });
                if (res.ok) {
                    const data = await res.json();
                    setAlerts(data);
                }
            } catch (error) {
                console.error(error);
            } finally {
                setLoading(false);
            }
        };
        fetchAlerts();
    }, []);

    const handleSubmit = async () => {
        const token = localStorage.getItem('token');
        try {
            const res = await fetch(`${API_URL}/job-alerts`, {
                method: "POST",
                headers: {
                    "Content-Type": "application/json",
                    Authorization: `Bearer ${token}`
                },
                body: JSON.stringify(formData)
            });

            if (res.ok) {
                const newAlert = await res.json();
                setAlerts([newAlert, ...alerts]);
                setIsOpen(false);
                setFormData({ keywords: "", location: "", frequency: "daily" });
            }
        } catch (error) {
            console.error(error);
        }
    };

    const handleDelete = async (id: number) => {
        const token = localStorage.getItem('token');
        try {
            await fetch(`${API_URL}/job-alerts/${id}`, {
                method: "DELETE",
                headers: { Authorization: `Bearer ${token}` }
            });
            setAlerts(alerts.filter(a => a.id !== id));
        } catch (error) {
            console.error(error);
        }
    };

    return (
        <div className="space-y-6">
            <div className="flex justify-between items-center">
                <h3 className="text-xl font-bold text-slate-800">Job Alerts</h3>
                <Dialog open={isOpen} onOpenChange={setIsOpen}>
                    <DialogTrigger asChild>
                        <Button className="bg-[#FF5722] hover:bg-[#F4511E] text-white">
                            <Plus size={16} className="mr-2" /> Create Alert
                        </Button>
                    </DialogTrigger>
                    <DialogContent className="bg-white sm:max-w-md border border-slate-200 shadow-xl">
                        <DialogHeader>
                            <DialogTitle className="text-xl font-bold text-slate-900">Create Job Alert</DialogTitle>
                        </DialogHeader>
                        <div className="space-y-4 py-4">
                            <div className="space-y-2">
                                <Label>Keywords</Label>
                                <Input
                                    placeholder="e.g. Frontend Developer, React"
                                    className="bg-white border-slate-300"
                                    value={formData.keywords}
                                    onChange={(e) => setFormData({ ...formData, keywords: e.target.value })}
                                />
                            </div>
                            <div className="space-y-2">
                                <Label>Location</Label>
                                <Input
                                    placeholder="e.g. Remote, Bangalore"
                                    className="bg-white border-slate-300"
                                    value={formData.location}
                                    onChange={(e) => setFormData({ ...formData, location: e.target.value })}
                                />
                            </div>
                            <div className="space-y-2">
                                <Label>Frequency</Label>
                                <Select value={formData.frequency} onValueChange={(val) => setFormData({ ...formData, frequency: val })}>
                                    <SelectTrigger className="bg-white border-slate-300">
                                        <SelectValue placeholder="Select Frequency" />
                                    </SelectTrigger>
                                    <SelectContent>
                                        <SelectItem value="daily">Daily</SelectItem>
                                        <SelectItem value="weekly">Weekly</SelectItem>
                                    </SelectContent>
                                </Select>
                            </div>

                            <Button className="w-full bg-[#FF5722] hover:bg-[#F4511E] text-white mt-4" onClick={handleSubmit}>
                                Create Alert
                            </Button>
                        </div>
                    </DialogContent>
                </Dialog>
            </div>

            <div className="space-y-4">
                {alerts.length === 0 && !loading && <div className="text-center py-8 text-slate-500">No job alerts configurated.</div>}

                {alerts.map((alert) => (
                    <Card key={alert.id} className="border border-slate-200">
                        <CardContent className="p-4 flex justify-between items-center">
                            <div className="flex items-center gap-4">
                                <div className="h-10 w-10 bg-orange-100 rounded-full flex items-center justify-center text-[#FF5722]">
                                    <Bell size={20} />
                                </div>
                                <div>
                                    <h4 className="font-bold text-slate-900">{alert.keywords}</h4>
                                    <p className="text-sm text-slate-500">{alert.location} • {alert.frequency} notifications</p>
                                </div>
                            </div>
                            <Button variant="ghost" size="icon" className="text-slate-400 hover:text-red-500" onClick={() => handleDelete(alert.id)}>
                                <Trash2 size={18} />
                            </Button>
                        </CardContent>
                    </Card>
                ))}
            </div>
        </div>
    );
}
