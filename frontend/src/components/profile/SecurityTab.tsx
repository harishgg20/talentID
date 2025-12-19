
"use client";

import { useState } from "react";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { AlertCircle, CheckCircle2, Eye, EyeOff } from "lucide-react";
import { API_URL } from "@/lib/config";
import { Alert, AlertDescription } from "@/components/ui/alert";

export default function SecurityTab() {
    const [currentPassword, setCurrentPassword] = useState("");
    const [newPassword, setNewPassword] = useState("");
    const [confirmPassword, setConfirmPassword] = useState("");

    // Visibility toggles
    const [showCurrent, setShowCurrent] = useState(false);
    const [showNew, setShowNew] = useState(false);
    const [showConfirm, setShowConfirm] = useState(false);

    const [error, setError] = useState("");
    const [success, setSuccess] = useState("");
    const [loading, setLoading] = useState(false);

    const handleChangePassword = async () => {
        setError("");
        setSuccess("");

        if (newPassword.length < 8) {
            setError("New password must be at least 8 characters long.");
            return;
        }

        if (newPassword !== confirmPassword) {
            setError("New passwords do not match.");
            return;
        }

        setLoading(true);
        const token = localStorage.getItem('token');

        try {
            const res = await fetch(`${API_URL}/auth/change-password`, {
                method: "POST",
                headers: {
                    "Content-Type": "application/json",
                    Authorization: `Bearer ${token}`
                },
                body: JSON.stringify({ currentPassword, newPassword })
            });

            const data = await res.json();

            if (res.ok) {
                setSuccess(data.message);
                setCurrentPassword("");
                setNewPassword("");
                setConfirmPassword("");
            } else {
                setError(data.message || "Failed to update password");
            }
        } catch (err) {
            setError("Something went wrong. Please try again.");
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="space-y-6">
            <Card className="border border-slate-200 shadow-sm">
                <CardHeader className="pb-4">
                    <CardTitle className="text-xl font-bold text-slate-900">Account Security</CardTitle>
                </CardHeader>
                <CardContent className="space-y-6">
                    <div>
                        <h3 className="font-semibold text-slate-800 mb-1">Change Password</h3>
                        <p className="text-sm text-slate-500 mb-4">Update your password to keep your account secure</p>

                        <div className="space-y-4 max-w-2xl">
                            <div className="space-y-2">
                                <Label htmlFor="current">Current Password <span className="text-red-500">*</span></Label>
                                <div className="relative">
                                    <Input
                                        id="current"
                                        type={showCurrent ? "text" : "password"}
                                        className="bg-white border-slate-300 pr-10"
                                        value={currentPassword}
                                        onChange={(e) => setCurrentPassword(e.target.value)}
                                    />
                                    <button
                                        type="button"
                                        className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-600"
                                        onClick={() => setShowCurrent(!showCurrent)}
                                    >
                                        {showCurrent ? <EyeOff size={16} /> : <Eye size={16} />}
                                    </button>
                                </div>
                            </div>

                            <div className="space-y-2">
                                <Label htmlFor="new">New Password <span className="text-red-500">*</span></Label>
                                <div className="relative">
                                    <Input
                                        id="new"
                                        type={showNew ? "text" : "password"}
                                        className="bg-white border-slate-300 pr-10"
                                        value={newPassword}
                                        onChange={(e) => setNewPassword(e.target.value)}
                                    />
                                    <button
                                        type="button"
                                        className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-600"
                                        onClick={() => setShowNew(!showNew)}
                                    >
                                        {showNew ? <EyeOff size={16} /> : <Eye size={16} />}
                                    </button>
                                </div>
                            </div>

                            <div className="space-y-2">
                                <Label htmlFor="confirm">Confirm New Password <span className="text-red-500">*</span></Label>
                                <div className="relative">
                                    <Input
                                        id="confirm"
                                        type={showConfirm ? "text" : "password"}
                                        className="bg-white border-slate-300 pr-10"
                                        value={confirmPassword}
                                        onChange={(e) => setConfirmPassword(e.target.value)}
                                    />
                                    <button
                                        type="button"
                                        className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-600"
                                        onClick={() => setShowConfirm(!showConfirm)}
                                    >
                                        {showConfirm ? <EyeOff size={16} /> : <Eye size={16} />}
                                    </button>
                                </div>
                            </div>

                            <Alert className="bg-orange-50 border-orange-200 text-orange-800">
                                <AlertCircle className="h-4 w-4 text-orange-600" />
                                <AlertDescription className="text-xs ml-2">
                                    For your security, your password must be at least 8 characters long and include uppercase letters, lowercase letters, and numbers.
                                </AlertDescription>
                            </Alert>

                            {error && (
                                <Alert variant="destructive">
                                    <AlertCircle className="h-4 w-4" />
                                    <AlertDescription>{error}</AlertDescription>
                                </Alert>
                            )}

                            {success && (
                                <Alert className="bg-green-50 border-green-200 text-green-800">
                                    <CheckCircle2 className="h-4 w-4 text-green-600" />
                                    <AlertDescription>{success}</AlertDescription>
                                </Alert>
                            )}

                            <div className="flex justify-end pt-2">
                                <Button
                                    className="bg-[#FF5722] hover:bg-[#F4511E] text-white"
                                    onClick={handleChangePassword}
                                    disabled={loading}
                                >
                                    {loading ? 'Updating...' : 'Change Password'}
                                </Button>
                            </div>
                        </div>
                    </div>
                </CardContent>
            </Card>

            <div className="space-y-4">
                <h3 className="font-bold text-slate-800">Security Tips</h3>
                <div className="space-y-2 text-sm text-slate-600">
                    <p className="flex items-start gap-2">
                        <CheckCircle2 className="h-4 w-4 text-green-500 mt-0.5 flex-shrink-0" />
                        <span>Use a <span className="font-semibold">strong password</span> - Create a unique password that's at least 12 characters long with a mix of letters, numbers, and symbols.</span>
                    </p>
                    <p className="flex items-start gap-2">
                        <CheckCircle2 className="h-4 w-4 text-green-500 mt-0.5 flex-shrink-0" />
                        <span>Never reuse passwords - Avoid using the same password across multiple sites or services.</span>
                    </p>
                    <p className="flex items-start gap-2">
                        <CheckCircle2 className="h-4 w-4 text-green-500 mt-0.5 flex-shrink-0" />
                        <span>Keep your devices secure - Always log out when using shared computers and keep your devices updated.</span>
                    </p>
                </div>
            </div>
        </div>
    );
}
