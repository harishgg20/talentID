
import React from 'react';
import { BookOpen, Users, Lock, Globe } from 'lucide-react';
import { motion } from 'framer-motion';

interface DSASheet {
    id: string;
    title: string;
    slug: string;
    description: string;
    author: string;
    type: 'Official' | 'Public' | 'Community';
    tags: string[];
    problem_count: number;
    created_at: string;
}

interface SheetCardProps {
    sheet: DSASheet;
    onClick: (sheet: DSASheet) => void;
}

const SheetCard: React.FC<SheetCardProps> = ({ sheet, onClick }) => {
    return (
        <motion.div
            whileHover={{ y: -2 }}
            className="bg-white rounded-xl p-4 border border-gray-100 hover:shadow-lg transition-all cursor-pointer"
            onClick={() => onClick(sheet)}
        >
            <div className="flex items-start justify-between mb-3">
                <div className={`p-2 rounded-lg ${sheet.type === 'Official' ? 'bg-orange-100 text-orange-600' :
                        'bg-blue-100 text-blue-600'
                    }`}>
                    <BookOpen size={20} />
                </div>
                <div className={`text-xs px-2 py-1 rounded-full ${sheet.type === 'Official' ? 'bg-orange-50 text-orange-600' :
                        sheet.type === 'Public' ? 'bg-green-50 text-green-600' :
                            'bg-gray-100 text-gray-600'
                    }`}>
                    {sheet.type}
                </div>
            </div>

            <h3 className="font-semibold text-gray-900 mb-1 line-clamp-1">{sheet.title}</h3>
            <p className="text-xs text-gray-500 mb-3 flex items-center gap-1">
                by {sheet.author}
            </p>

            <div className="flex items-center gap-4 text-xs text-gray-500 mb-3">
                <span className="flex items-center gap-1">
                    <BookOpen size={14} />
                    {sheet.problem_count} problems
                </span>
                {/* Fallback for followers/users if not in DB yet */}
                <span className="flex items-center gap-1">
                    <Users size={14} />
                    1 followers
                </span>
            </div>

            <div className="flex flex-wrap gap-2 mt-auto">
                <span className="px-2 py-1 bg-red-50 text-red-600 text-[10px] rounded font-medium">
                    Community
                </span>
                <span className="px-2 py-1 bg-green-50 text-green-600 text-[10px] rounded font-medium">
                    Public
                </span>
                {sheet.tags && sheet.tags.slice(0, 2).map((tag) => (
                    <span key={tag} className="px-2 py-1 bg-gray-100 text-gray-600 text-[10px] rounded">
                        {tag}
                    </span>
                ))}
            </div>
        </motion.div>
    );
};

export default SheetCard;
