
'use client';

import React, { useState } from 'react';
import { useRouter } from 'next/navigation';
import { ArrowLeft, Edit3, Globe, Lock, Save } from 'lucide-react';

export default function CreateSheetPage() {
    const router = useRouter();
    const [formData, setFormData] = useState({
        title: '',
        description: '',
        visibility: 'Public', // Public, Private
        category: 'General',
        tags: '',
        icon: '📝', // Default icon
    });
    const [loading, setLoading] = useState(false);

    const handleSubmit = async () => {
        setLoading(true);
        try {
            const res = await fetch('http://localhost:5000/api/dsa/sheets', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({
                    title: formData.title,
                    description: formData.description,
                    visibility: formData.visibility,
                    category: formData.category,
                    tags: formData.tags.split(',').map(t => t.trim()).filter(Boolean),
                    icon: formData.icon
                })
            });

            if (res.ok) {
                // Redirect back to sheets list
                router.push('/learning/dsa?tab=sheets');
            } else {
                alert('Failed to create sheet');
            }
        } catch (error) {
            console.error('Error creating sheet:', error);
            alert('Error creating sheet');
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="min-h-screen bg-gray-50 p-6">
            <div className="max-w-6xl mx-auto">
                {/* Header */}
                <div className="flex items-center gap-4 mb-6">
                    <button onClick={() => router.back()} className="text-gray-500 hover:text-gray-700">
                        <ArrowLeft size={20} />
                    </button>
                    <div>
                        <div className="flex items-center gap-2 text-sm text-gray-500 mb-1">
                            <span>DSA Center</span>
                            <span>/</span>
                            <span>Study Sheets</span>
                            <span>/</span>
                            <span className="text-orange-600 font-medium">Create New Sheet</span>
                        </div>
                        <h1 className="text-2xl font-bold text-gray-900 flex items-center gap-2">
                            <span className="p-1 bg-orange-100 rounded text-orange-600 text-lg">📝</span>
                            Create Study Sheet
                        </h1>
                        <p className="text-sm text-gray-500 mt-1">Design a personalized learning path to master DSA concepts.</p>
                    </div>
                </div>

                {/* Main Form */}
                <div className="grid grid-cols-12 gap-6">
                    <div className="col-span-12 lg:col-span-9 space-y-6">
                        {/* Basic Info Card */}
                        <div className="bg-white rounded-xl border border-gray-100 p-6 shadow-sm">
                            <div className="space-y-4">
                                <div>
                                    <label className="block text-xs font-semibold text-gray-700 uppercase mb-2">Choose an Icon</label>
                                    <div className="flex gap-2">
                                        {['📝', '📈', '🚀', '🔥', '⭐', '💡', '🧠', '⚙️', '💻', '🌐', '🛡️', '🎨'].map(icon => (
                                            <button
                                                key={icon}
                                                onClick={() => setFormData({ ...formData, icon })}
                                                className={`w-8 h-8 flex items-center justify-center rounded border ${formData.icon === icon ? 'bg-orange-50 border-orange-500 text-orange-600' : 'border-gray-200 hover:bg-gray-50'
                                                    }`}
                                            >
                                                {icon}
                                            </button>
                                        ))}
                                    </div>
                                </div>

                                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                                    <div className="md:col-span-2">
                                        <label className="block text-xs font-semibold text-gray-700 mb-1">Sheet Name <span className="text-red-500">*</span></label>
                                        <input
                                            type="text"
                                            value={formData.title}
                                            onChange={(e) => setFormData({ ...formData, title: e.target.value })}
                                            placeholder="e.g. Top 50 Interview Questions"
                                            className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-orange-500 focus:border-orange-500 outline-none transition-all text-sm"
                                        />
                                    </div>
                                </div>

                                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                                    <div>
                                        <label className="block text-xs font-semibold text-gray-700 mb-1">Visibility</label>
                                        <select
                                            value={formData.visibility}
                                            onChange={(e) => setFormData({ ...formData, visibility: e.target.value })}
                                            className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-orange-500 focus:border-orange-500 outline-none text-sm bg-white"
                                        >
                                            <option value="Public">Public</option>
                                            <option value="Private">Private</option>
                                        </select>
                                    </div>
                                    <div>
                                        <label className="block text-xs font-semibold text-gray-700 mb-1">Category</label>
                                        <select
                                            value={formData.category}
                                            onChange={(e) => setFormData({ ...formData, category: e.target.value })}
                                            className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-orange-500 focus:border-orange-500 outline-none text-sm bg-white"
                                        >
                                            <option value="General">General</option>
                                            <option value="Interview Prep">Interview Prep</option>
                                            <option value="Topic Deep Dive">Topic Deep Dive</option>
                                            <option value="Company Specific">Company Specific</option>
                                        </select>
                                    </div>
                                </div>

                                <div>
                                    <label className="block text-xs font-semibold text-gray-700 mb-1">Description <span className="text-red-500">*</span></label>
                                    <textarea
                                        value={formData.description}
                                        onChange={(e) => setFormData({ ...formData, description: e.target.value })}
                                        rows={4}
                                        placeholder="Describe what this sheet covers, who it's for, and what learners will gain..."
                                        className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-orange-500 focus:border-orange-500 outline-none transition-all text-sm resize-none"
                                    />
                                </div>

                                <div>
                                    <label className="block text-xs font-semibold text-gray-700 mb-1">Tags (comma separated)</label>
                                    <input
                                        type="text"
                                        value={formData.tags}
                                        onChange={(e) => setFormData({ ...formData, tags: e.target.value })}
                                        placeholder="e.g. arrays, dsa, apache"
                                        className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-orange-500 focus:border-orange-500 outline-none transition-all text-sm"
                                    />
                                </div>
                            </div>

                            <div className="mt-6 flex justify-end gap-3 pt-6 border-t border-gray-100">
                                <button
                                    onClick={() => router.back()}
                                    className="px-4 py-2 text-sm text-gray-600 hover:text-gray-900 font-medium"
                                >
                                    Cancel
                                </button>
                                <button
                                    onClick={handleSubmit}
                                    disabled={loading}
                                    className="px-4 py-2 bg-orange-500 text-white rounded-lg hover:bg-orange-600 transition-colors text-sm font-medium flex items-center gap-2"
                                >
                                    {loading ? 'Creating...' : (
                                        <>Create Sheet <span className="text-xs">+</span></>
                                    )}
                                </button>
                            </div>
                        </div>
                    </div>

                    {/* Sidebar / Quick Tips */}
                    <div className="col-span-12 lg:col-span-3">
                        <div className="bg-yellow-50 border border-yellow-100 rounded-xl p-4">
                            <h3 className="text-sm font-bold text-yellow-800 flex items-center gap-2 mb-3">
                                <span className="text-lg">💡</span> Quick Tips
                            </h3>
                            <ul className="text-xs text-yellow-700 space-y-2 list-inside list-disc">
                                <li>Focus on <span className="font-semibold">Quality</span> over quantity.</li>
                                <li>Select <span className="font-semibold">3-5 core topics</span>.</li>
                                <li>Add problems with varying difficulty.</li>
                                <li>Write a clear description.</li>
                            </ul>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
}
