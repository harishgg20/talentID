
"use client";

import { useState } from "react";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import { Plus, X } from "lucide-react";
import { API_URL } from "@/lib/config";
import { Badge } from "@/components/ui/badge";

interface Hobby {
    id: number;
    name: string;
}

export default function HobbiesTab() {
    const [hobbies, setHobbies] = useState<Hobby[]>([]);
    const [loading, setLoading] = useState(true);
    const [isOpen, setIsOpen] = useState(false);
    const [hobbyInput, setHobbyInput] = useState("");

    const pastelColors = [
        "bg-red-100 text-red-800",
        "bg-orange-100 text-orange-800",
        "bg-amber-100 text-amber-800",
        "bg-yellow-100 text-yellow-800",
        "bg-lime-100 text-lime-800",
        "bg-green-100 text-green-800",
        "bg-emerald-100 text-emerald-800",
        "bg-teal-100 text-teal-800",
        "bg-cyan-100 text-cyan-800",
        "bg-sky-100 text-sky-800",
        "bg-blue-100 text-blue-800",
        "bg-indigo-100 text-indigo-800",
        "bg-violet-100 text-violet-800",
        "bg-purple-100 text-purple-800",
        "bg-fuchsia-100 text-fuchsia-800",
        "bg-pink-100 text-pink-800",
        "bg-rose-100 text-rose-800",
    ];

    const getRandomColor = (id: number) => {
        return pastelColors[id % pastelColors.length];
    };

    // Fetch Hobbies on mount
    useState(() => {
        const fetchHobbies = async () => {
            const token = localStorage.getItem('token');
            try {
                const res = await fetch(`${API_URL}/hobbies`, {
                    headers: { Authorization: `Bearer ${token}` }
                });
                if (res.ok) {
                    const data = await res.json();
                    setHobbies(data);
                }
            } catch (error) {
                console.error(error);
            } finally {
                setLoading(false);
            }
        };
        fetchHobbies();
    });

    const handleSubmit = async () => {
        const token = localStorage.getItem('token');

        // Split by comma if user enters multiple
        const names = hobbyInput.split(',').map(s => s.trim()).filter(s => s.length > 0);

        try {
            const res = await fetch(`${API_URL}/hobbies`, {
                method: "POST",
                headers: {
                    "Content-Type": "application/json",
                    Authorization: `Bearer ${token}`
                },
                body: JSON.stringify({ names })
            });

            if (res.ok) {
                const newHobbies = await res.json();
                // Backend returns array of created hobbies
                setHobbies([...newHobbies, ...hobbies]);
                setIsOpen(false);
                setHobbyInput("");
            }
        } catch (error) {
            console.error(error);
        }
    };

    const handleDelete = async (id: number) => {
        const token = localStorage.getItem('token');
        try {
            await fetch(`${API_URL}/hobbies/${id}`, {
                method: "DELETE",
                headers: { Authorization: `Bearer ${token}` }
            });
            setHobbies(hobbies.filter(h => h.id !== id));
        } catch (error) {
            console.error(error);
        }
    };

    return (
        <div className="space-y-6">
            <div className="flex justify-between items-center">
                <h3 className="text-xl font-bold text-slate-800">Hobbies & Interests</h3>
                <Dialog open={isOpen} onOpenChange={setIsOpen}>
                    <DialogTrigger asChild>
                        <Button className="bg-[#FF5722] hover:bg-[#F4511E] text-white">
                            <Plus size={16} className="mr-2" /> Add Hobby
                        </Button>
                    </DialogTrigger>
                    <DialogContent className="bg-white sm:max-w-md border border-slate-200 shadow-xl">
                        <DialogHeader>
                            <DialogTitle className="text-xl font-bold text-slate-900">Add Hobby</DialogTitle>
                        </DialogHeader>
                        <div className="space-y-4 py-4">
                            <div className="space-y-2">
                                <Input
                                    placeholder="e.g. Photography, Reading, Hiking"
                                    className="bg-white border-slate-300"
                                    value={hobbyInput}
                                    onChange={(e) => setHobbyInput(e.target.value)}
                                />
                            </div>

                            <Button className="w-full bg-[#FF5722] hover:bg-[#F4511E] text-white mt-4" onClick={handleSubmit}>
                                Save Hobby
                            </Button>
                        </div>
                    </DialogContent>
                </Dialog>
            </div>

            <div className="bg-white p-6 rounded-xl border border-slate-200 shadow-sm">
                <div className="flex flex-wrap gap-3">
                    {hobbies.length === 0 && <p className="text-slate-500 italic">No hobbies added yet.</p>}
                    {hobbies.map((hobby) => (
                        <div
                            key={hobby.id}
                            className={`px-4 py-2 rounded-full text-sm font-medium flex items-center gap-2 ${getRandomColor(hobby.id)}`}
                        >
                            {hobby.name}
                            <button onClick={() => handleDelete(hobby.id)} className="hover:text-red-600 focus:outline-none ml-1">
                                <X size={14} />
                            </button>
                        </div>
                    ))}
                </div>
            </div>
        </div>
    );
}
