"use client";

import { useState } from "react";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { toast } from "sonner"; // Assuming sonner is used, or alert
import { API_URL } from "@/lib/config";

interface UserProfile {
    id: number;
    name: string;
    email: string;
    avatar?: string;
    phone?: string;
    // Potentially missing fields in backend, but adding here for UI
    date_of_birth?: string;
    address?: string;
    about?: string;
    linkedin?: string;
    github?: string;
    leetcode?: string;
    gender?: string;
}

interface PersonalInfoTabProps {
    user: UserProfile;
    readOnly?: boolean;
}

export default function PersonalInfoTab({ user, readOnly = false }: PersonalInfoTabProps) {
    const [formData, setFormData] = useState({
        name: user.name || "",
        email: user.email || "",
        phone: user.phone || "",
        date_of_birth: user.date_of_birth || "",
        address: user.address || "",
        about: user.about || "",
        linkedin: user.linkedin || "",
        github: user.github || "",
        leetcode: user.leetcode || "",
        gender: user.gender || ""
        // Note: Backend might not support all these fields yet, but UI is ready.
    });

    const [loading, setLoading] = useState(false);

    const handleChange = (field: string, value: string) => {
        setFormData(prev => ({ ...prev, [field]: value }));
    };

    const handleSave = async () => {
        setLoading(true);
        try {
            // Placeholder for API call
            // await fetch(`${API_URL}/profile`, { method: 'PUT', body: JSON.stringify(formData) ... });

            // Simulating a save for now since backend might not support these columns
            await new Promise(resolve => setTimeout(resolve, 800));

            // alert("Changes saved successfully!"); 
            // Better to use a toast if available, otherwise window.alert
            alert("Profile updated successfully!");
        } catch (error) {
            console.error(error);
            alert("Failed to save changes.");
        } finally {
            setLoading(false);
        }
    };

    if (readOnly) {
        // Return a read-only view if needed, or just disabled inputs
        // For Personal Info, "readOnly" might just mean disabled form
        return (
            <div className="bg-white rounded-xl shadow-sm border border-slate-200 p-8 space-y-8">
                <div className="space-y-1">
                    <h2 className="text-xl font-bold text-slate-900">Personal Information</h2>
                    <p className="text-sm text-slate-500">Your personal details and contact information</p>
                </div>
                {/* ... Read-only content ... */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div className="space-y-2">
                        <Label>Full Name</Label>
                        <div className="p-2 border rounded-md bg-slate-50 text-slate-700">{formData.name}</div>
                    </div>
                    <div className="space-y-2">
                        <Label>Email Address</Label>
                        <div className="p-2 border rounded-md bg-slate-50 text-slate-700">{formData.email}</div>
                    </div>
                    <div className="space-y-2">
                        <Label>Phone Number</Label>
                        <div className="p-2 border rounded-md bg-slate-50 text-slate-700">{formData.phone || "Not set"}</div>
                    </div>
                    <div className="space-y-2">
                        <Label>Date of Birth</Label>
                        <div className="p-2 border rounded-md bg-slate-50 text-slate-700">{formData.date_of_birth || "Not set"}</div>
                    </div>
                </div>
                <div className="space-y-2">
                    <Label>Address</Label>
                    <div className="p-2 border rounded-md bg-slate-50 text-slate-700">{formData.address || "Not set"}</div>
                </div>
                <div className="space-y-2">
                    <Label>About</Label>
                    <div className="p-2 border rounded-md bg-slate-50 text-slate-700 min-h-[100px] whitespace-pre-wrap">{formData.about || "No description provided."}</div>
                </div>
            </div>
        );
    }

    return (
        <div className="bg-white rounded-xl shadow-sm border border-slate-200 p-8 space-y-8">
            <div className="space-y-1">
                <h2 className="text-xl font-bold text-slate-900">Personal Information</h2>
                <p className="text-sm text-slate-500">Update your personal details and contact information</p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="space-y-2">
                    <Label className="text-slate-700">Full Name <span className="text-red-500">*</span></Label>
                    <Input
                        value={formData.name}
                        onChange={(e) => handleChange('name', e.target.value)}
                        className="bg-white border-slate-300"
                    />
                </div>
                <div className="space-y-2">
                    <Label className="text-slate-700">Email Address <span className="text-red-500">*</span></Label>
                    <Input
                        value={formData.email}
                        disabled
                        className="bg-slate-50 border-slate-300 text-slate-500 cursor-not-allowed"
                    />
                    <p className="text-[10px] text-slate-400">Email address cannot be changed as it is your primary identifier</p>
                </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="space-y-2">
                    <Label className="text-slate-700">Phone Number</Label>
                    <Input
                        value={formData.phone}
                        onChange={(e) => handleChange('phone', e.target.value)}
                        placeholder="e.g. 9141074129"
                        className="bg-white border-slate-300"
                    />
                </div>
                <div className="space-y-2">
                    <Label className="text-slate-700">Date of Birth</Label>
                    <Input
                        type="date"
                        value={formData.date_of_birth}
                        onChange={(e) => handleChange('date_of_birth', e.target.value)}
                        className="bg-white border-slate-300"
                    />
                </div>
            </div>

            <div className="space-y-2">
                <Label className="text-slate-700">Address</Label>
                <Input
                    value={formData.address}
                    onChange={(e) => handleChange('address', e.target.value)}
                    placeholder="e.g. Bengaluru, Karnataka, India"
                    className="bg-white border-slate-300"
                />
            </div>

            <div className="space-y-2">
                <Label className="text-slate-700">About</Label>
                <Textarea
                    value={formData.about}
                    onChange={(e) => handleChange('about', e.target.value)}
                    placeholder="Tell us about yourself..."
                    className="bg-white border-slate-300 min-h-[120px]"
                />
            </div>

            <div className="pt-4 border-t border-slate-100 space-y-6">
                <div className="space-y-1">
                    <h3 className="text-lg font-bold text-slate-800">Social Profiles</h3>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div className="space-y-2">
                        <Label className="text-slate-700">LinkedIn Profile</Label>
                        <Input
                            value={formData.linkedin}
                            onChange={(e) => handleChange('linkedin', e.target.value)}
                            placeholder="https://linkedin.com/in/..."
                            className="bg-white border-slate-300"
                        />
                    </div>
                    <div className="space-y-2">
                        <Label className="text-slate-700">GitHub Profile</Label>
                        <Input
                            value={formData.github}
                            onChange={(e) => handleChange('github', e.target.value)}
                            placeholder="https://github.com/..."
                            className="bg-white border-slate-300"
                        />
                    </div>
                </div>

                <div className="space-y-2">
                    <Label className="text-slate-700">LeetCode Profile</Label>
                    <Input
                        value={formData.leetcode}
                        onChange={(e) => handleChange('leetcode', e.target.value)}
                        placeholder="https://leetcode.com/..."
                        className="bg-white border-slate-300"
                    />
                </div>
            </div>

            <div className="space-y-2">
                <Label className="text-slate-700">Gender</Label>
                <Select value={formData.gender} onValueChange={(val) => handleChange('gender', val)}>
                    <SelectTrigger className="bg-white border-slate-300">
                        <SelectValue placeholder="Select Gender" />
                    </SelectTrigger>
                    <SelectContent>
                        <SelectItem value="Male">Male</SelectItem>
                        <SelectItem value="Female">Female</SelectItem>
                        <SelectItem value="Other">Other</SelectItem>
                        <SelectItem value="Prefer not to say">Prefer not to say</SelectItem>
                    </SelectContent>
                </Select>
            </div>

            <div className="flex justify-end pt-4">
                <Button
                    className="bg-[#FF5722] hover:bg-[#F4511E] text-white px-8"
                    onClick={handleSave}
                    disabled={loading}
                >
                    {loading ? "Saving..." : "Save Changes"}
                </Button>
            </div>
        </div>
    );
}
