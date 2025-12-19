import React, { useState } from 'react';
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { ChevronRight, Star, Share2, ThumbsUp, ThumbsDown, MessageSquare, PlayCircle, ExternalLink, ArrowLeft, Video, Code, FileText, Building2, CheckCircle } from "lucide-react";

interface Problem {
    id: number;
    title: string;
    slug: string;
    difficulty: 'Easy' | 'Medium' | 'Hard';
    tags: string[];
    companies: string[];
    platform: string;
    url: string;
    acceptance_rate?: number;
    content?: string;
    examples?: any[];
    video_id?: string;
    hints?: string[];
    starter_code?: string;
    solution?: string;
}

interface ProblemDetailViewProps {
    problem: Problem;
    onBack: () => void;
    onSelectCompany?: (company: string) => void;
    onSelectProblem?: (slug: string) => void;
    initialTab?: string;
}

export default function ProblemDetailView({ problem, onBack, onSelectCompany, onSelectProblem, initialTab = 'problem' }: ProblemDetailViewProps) {
    const [activeTab, setActiveTab] = useState(initialTab);
    const [solutionLang, setSolutionLang] = useState('python');
    const [isStarred, setIsStarred] = useState(false);
    const [isSolved, setIsSolved] = useState(false);
    const [localHints, setLocalHints] = useState<string[]>(problem.hints || []);


    React.useEffect(() => {
        setLocalHints(problem.hints || []);
    }, [problem.hints]);

    // Mock Data for "Two Sum" (or generic fallback)
    const solutions = {
        python: `class Solution:
    def twoSum(self, nums: List[int], target: int) -> List[int]:
        # Hash Map Approach
        # Time Complexity: O(n)
        # Space Complexity: O(n)
        
        seen = {}
        for i, num in enumerate(nums):
            complement = target - num
            if complement in seen:
                return [seen[complement], i]
            seen[num] = i
        return []`,
        java: `class Solution {
    public int[] twoSum(int[] nums, int target) {
        // Hash Map Approach
        Map<Integer, Integer> map = new HashMap<>();
        for (int i = 0; i < nums.length; i++) {
            int complement = target - nums[i];
            if (map.containsKey(complement)) {
                return new int[] { map.get(complement), i };
            }
            map.put(nums[i], i);
        }
        return new int[] {};
    }
}`,
        cpp: `class Solution {
public:
    vector<int> twoSum(vector<int>& nums, int target) {
        unordered_map<int, int> seen;
        for (int i = 0; i < nums.size(); ++i) {
            int complement = target - nums[i];
            if (seen.count(complement)) {
                return {seen[complement], i};
            }
            seen[nums[i]] = i;
        }
        return {};
    }
};`,
        javascript: `/**
 * @param {number[]} nums
 * @param {number} target
 * @return {number[]}
 */
var twoSum = function(nums, target) {
    const map = new Map();
    for (let i = 0; i < nums.length; i++) {
        const complement = target - nums[i];
        if (map.has(complement)) {
            return [map.get(complement), i];
        }
        map.set(nums[i], i);
    }
    return [];
    };`,
        csharp: `public class Solution {
    public int[] TwoSum(int[] nums, int target) {
        // Hash Map Approach
        Dictionary<int, int> map = new Dictionary<int, int>();
        for (int i = 0; i < nums.Length; i++) {
            int complement = target - nums[i];
            if (map.ContainsKey(complement)) {
                return new int[] { map[complement], i };
            }
            map[nums[i]] = i;
        }
        return new int[0];
    }
}`
    };

    // Detailed Explanations
    const solutionExplanations = {
        'two-sum': {
            title: "Hash Map (One Pass)",
            intuition: "We need to find two numbers that add up to a specific target. The brute force approach checks every pair, taking O(n²) time. Can we do better? Yes! As we iterate through the array, for each number `x`, we simply need to know if `target - x` exists in the array.",
            approach: [
                "Initialize an empty Hash Map (Dictionary in Python) to store values and their indices.",
                "Iterate through the array one element at a time.",
                "For each element `num`, calculate the `complement` needed to reach the target: `complement = target - num`.",
                "Check if this `complement` exists in our Hash Map.",
                "If it exists, we found the pair! Return the index of the complement (from the map) and the current index.",
                "If not, add the current number and its index to the map for future lookups."
            ],
            complexity: {
                time: "O(n) - We traverse the list containing n elements exactly once. Each lookup in the hash map costs only O(1) on average.",
                space: "O(n) - The extra space required depends on the number of items stored in the hash map, which stores at most n elements."
            }
        }
    };

    const companiesMock = [
        "Amazon", "Google", "Facebook", "Microsoft", "Apple", "Adobe", "Uber", "Bloomberg", "ByteDance", "Oracle", "Cisco", "Salesforce", "Goldman Sachs", "PayPal", "Visa", "Walmart Global Tech"
    ];

    const primaryTag = problem.tags[0] || 'Array';

    // Specific Video Solutions (NeetCode/other high quality sources)
    // Specific Video Solutions (NeetCode/other high quality sources)
    const specificVideos: Record<string, string> = {
        'two-sum': 'KLlXCFG5TnA', // NeetCode: Two Sum
        'reverse-linked-list': 'G0_I-ZF0S38', // NeetCode: Reverse Linked List
        '3sum': 'jzZsG8n2R9A', // NeetCode: 3Sum
        'subarray-sum-equals-k': 'fFVZt-6sgyo', // NeetCode: Subarray Sum Equals K
        '4sum': 'EYeR-_1NRlQ', // NeetCode: 4Sum
        'two-sum-ii': 'cQ1Oz4ckceM', // NeetCode: Two Sum II
    };

    const videoId = problem.video_id || (specificVideos as any)[problem.slug];

    // Problem Content Mock Data
    const problemContent = {
        'two-sum': {
            description: `Given an array of integers <code>nums</code> and an integer <code>target</code>, return <em>indices of the two numbers such that they add up to <code>target</code></em>. <br/><br/> You may assume that each input would have <strong>exactly one solution</strong>, and you may not use the <em>same</em> element twice. <br/> You can return the answer in any order.`,
            examples: [
                { input: 'nums = [2,7,11,15], target = 9', output: '[0,1]', explanation: 'Because nums[0] + nums[1] == 9, we return [0, 1].' },
                { input: 'nums = [3,2,4], target = 6', output: '[1,2]', explanation: '' }
            ]
        },
        '3sum': {
            description: `Given an integer array nums, return all the triplets <code>[nums[i], nums[j], nums[k]]</code> such that <code>i != j</code>, <code>i != k</code>, and <code>j != k</code>, and <code>nums[i] + nums[j] + nums[k] == 0</code>. <br/><br/> Notice that the solution set must not contain duplicate triplets.`,
            examples: [
                { input: 'nums = [-1,0,1,2,-1,-4]', output: '[[-1,-1,2],[-1,0,1]]', explanation: 'The distinct triplets are [-1,0,1] and [-1,-1,2].' },
                { input: 'nums = [0,1,1]', output: '[]', explanation: 'The only possible triplet does not sum up to 0.' }
            ]
        },
        '4sum': {
            description: `Given an array nums of n integers, return an array of all the unique quadruplets <code>[nums[a], nums[b], nums[c], nums[d]]</code> such that: <code>0 <= a, b, c, d < n</code>, all indices are distinct, and <code>nums[a] + nums[b] + nums[c] + nums[d] == target</code>.`,
            examples: [
                { input: 'nums = [1,0,-1,0,-2,2], target = 0', output: '[[-2,-1,1,2],[-2,0,0,2],[-1,0,0,1]]', explanation: '' },
                { input: 'nums = [2,2,2,2,2], target = 8', output: '[[2,2,2,2]]', explanation: '' }
            ]
        },
        'two-sum-ii': {
            description: `Given a <strong>1-indexed</strong> array of integers <code>numbers</code> that is already <strong>sorted in non-decreasing order</strong>, find two numbers such that they add up to a specific <code>target</code> number.`,
            examples: [
                { input: 'numbers = [2,7,11,15], target = 9', output: '[1,2]', explanation: 'The sum of 2 and 7 is 9. Therefore, index1 = 1, index2 = 2. We return [1, 2].' }
            ]
        },
        'subarray-sum-equals-k': {
            description: `Given an array of integers <code>nums</code> and an integer <code>k</code>, return <em>the total number of subarrays whose sum equals to <code>k</code></em>. <br/><br/> A subarray is a contiguous non-empty sequence of elements within an array.`,
            examples: [
                { input: 'nums = [1,1,1], k = 2', output: '2', explanation: '' },
                { input: 'nums = [1,2,3], k = 3', output: '2', explanation: '' }
            ]
        }
    };



    // Determine if content is available
    const hasContent = !!(problem.content || (problemContent as any)[problem.slug]?.description);

    return (
        <div className="space-y-6">
            {/* Context Back Button */}
            <div className="flex items-center gap-2 text-sm text-slate-500 cursor-pointer hover:text-[#FF5722]" onClick={onBack}>
                <ArrowLeft size={16} /> Back to Problems
            </div>

            {/* Main Header Card */}
            <div className="rounded-2xl overflow-hidden shadow-xl bg-white border border-slate-200">
                {/* Orange Top Bar */}
                <div className="bg-[#FF5722] p-8 text-white relative overflow-hidden">
                    <div className="relative z-10 flex flex-col gap-4">
                        <div className="flex flex-col gap-4">
                            <h1 className="text-3xl font-bold">{problem.id}. {problem.title}</h1>

                            {/* Badges Row */}
                            <div className="flex items-center gap-3">
                                <Badge className={`
                                    ${problem.difficulty === 'Easy' ? 'bg-green-500 text-white hover:bg-green-600' : ''}
                                    ${problem.difficulty === 'Medium' ? 'bg-yellow-500 text-white hover:bg-yellow-600' : ''}
                                    ${problem.difficulty === 'Hard' ? 'bg-red-500 text-white hover:bg-red-600' : ''}
                                    border-none px-3 py-1 text-sm
                                `}>
                                    {problem.difficulty}
                                </Badge>
                                <Badge variant="secondary" className="bg-white/20 text-white hover:bg-white/30 border-none px-3 py-1 text-sm">
                                    {(problem.acceptance_rate || 61.0).toFixed(1)}% Acceptance
                                </Badge>
                            </div>

                            {/* SEO Tags Row */}
                            <div className="flex flex-wrap items-center gap-2">
                                <Share2 size={16} className="opacity-70 mr-1" />
                                {problem.tags.length > 0 ? problem.tags.map(tag => (
                                    <Badge key={tag} variant="outline" className="border-white/30 text-white rounded-full bg-white/10 hover:bg-white/20 transition-colors cursor-pointer px-3">
                                        {tag}
                                    </Badge>
                                )) : (
                                    <>
                                        <Badge variant="outline" className="border-white/30 text-white rounded-full bg-white/10 px-3">Array</Badge>
                                        <Badge variant="outline" className="border-white/30 text-white rounded-full bg-white/10 px-3">Hash Table</Badge>
                                    </>
                                )}
                            </div>

                            {/* Asked By Row */}
                            <div className="flex flex-wrap items-center gap-2 text-sm">
                                <span className="opacity-80 flex items-center gap-2 font-medium bg-white/10 px-2 py-1 rounded-md">
                                    <Building2 size={14} /> Asked by:
                                </span>
                                {problem.companies && problem.companies.length > 0 ? problem.companies.slice(0, 5).map(c => (
                                    <Badge key={c} variant="secondary" className="bg-white text-[#FF5722] hover:bg-orange-50 font-bold border-none px-2 py-1">
                                        {c.charAt(0)} <span className="ml-1 font-normal text-slate-700">{c}</span>
                                    </Badge>
                                )) : (
                                    ["Amazon", "Microsoft", "Uber"].map(c => (
                                        <Badge key={c} variant="secondary" className="bg-white text-[#FF5722] hover:bg-orange-50 font-bold border-none px-2 py-1">
                                            {c.charAt(0)} <span className="ml-1 font-normal text-slate-700">{c}</span>
                                        </Badge>
                                    ))
                                )}
                                {problem.companies && problem.companies.length > 5 && (
                                    <Badge variant="secondary" className="bg-white/20 text-white hover:bg-white/30 border-none px-2 py-1">
                                        +{problem.companies.length - 5}
                                    </Badge>
                                )}
                            </div>

                            {/* Action Buttons */}
                            <div className="flex items-center gap-3 pt-2">
                                <Button
                                    className={`font-bold gap-2 border transition-all ${isStarred ? 'bg-yellow-400 text-slate-900 border-yellow-500 hover:bg-yellow-500' : 'bg-white text-slate-700 hover:bg-slate-50 border-input'}`}
                                    onClick={() => setIsStarred(!isStarred)}
                                >
                                    <Star size={18} className={isStarred ? "fill-slate-900 text-slate-900" : ""} />
                                    {isStarred ? "Starred" : "Star"}
                                </Button>
                                <Button
                                    className={`font-bold gap-2 border transition-all ${isSolved ? 'bg-green-500 text-white border-green-600 hover:bg-green-600' : 'bg-white text-slate-700 hover:bg-slate-50 border-input'}`}
                                    onClick={() => setIsSolved(!isSolved)}
                                >
                                    <CheckCircle size={18} className={isSolved ? "fill-white text-green-500" : ""} />
                                    {isSolved ? "Solved" : "Mark Solved"}
                                </Button>
                            </div>
                        </div>


                    </div>

                    {/* Action Buttons */}
                    <div className="flex items-center gap-3 mt-4">
                        <Button
                            variant="secondary"
                            className="bg-white text-[#FF5722] hover:bg-orange-50 font-bold border-none"
                            onClick={() => {
                                const targetUrl = (problem.url && problem.url !== '#') ? problem.url : `https://leetcode.com/problems/${problem.slug}`;
                                window.open(targetUrl, '_blank');
                            }}
                        >
                            Solve Problem
                        </Button >
                        <Button variant="outline" className="bg-transparent text-white border-white/30 hover:bg-white/10" onClick={() => setActiveTab('video')}>
                            <PlayCircle size={16} className="mr-2" /> Video Solution
                        </Button>
                    </div >
                </div >
                <div className="absolute right-0 bottom-0 h-64 w-64 bg-white/10 rounded-full blur-3xl translate-x-1/2 translate-y-1/2"></div>
            </div >

            {/* Content Area */}
            < div className="flex flex-col lg:flex-row" >
                {/* Left Main Content */}
                < div className="flex-1 border-r border-slate-100" >
                    < div className="flex items-center border-b border-slate-100 px-6 gap-6" >
                        {
                            [
                                { id: 'problem', label: 'Problem', icon: FileText, visible: true },
                                { id: 'hints', label: `Hints (${localHints?.length || 0})`, icon: null, visible: hasContent },
                                { id: 'solutions', label: 'Solutions', icon: Code, visible: hasContent },
                                { id: 'video', label: 'Video', icon: Video, visible: hasContent },
                                { id: 'notes', label: 'Notes', icon: null, visible: hasContent }, // Disabled effectively by hiding
                                { id: 'companies', label: 'Companies (' + companiesMock.length + ')', icon: Building2, visible: true }
                            ]
                                .filter(tab => tab.visible)
                                .map(tab => (
                                    <button
                                        key={tab.id}
                                        onClick={() => setActiveTab(tab.id)}
                                        className={`
                                        py-4 text-sm font-medium border-b-2 transition-colors flex items-center gap-2
                                        ${activeTab === tab.id
                                                ? 'border-[#FF5722] text-[#FF5722]'
                                                : 'border-transparent text-slate-500 hover:text-slate-800'}
                                    `}
                                    >
                                        {tab.icon && <tab.icon size={14} />}
                                        {tab.label}
                                    </button>
                                ))
                        }
                    </div >

                    {/* Tab Content */}
                    < div className="p-8 min-h-[500px]" >
                        {activeTab === 'problem' && (
                            <div className="space-y-8 animate-in fade-in duration-300">
                                <div className="prose max-w-none text-slate-700">
                                    {problem.content ? (
                                        <div className="text-lg leading-relaxed mb-6" dangerouslySetInnerHTML={{ __html: problem.content }} />
                                    ) : (
                                        <div
                                            className="text-lg leading-relaxed mb-6"
                                            dangerouslySetInnerHTML={{ __html: (problemContent as any)[problem.slug]?.description || "Problem description coming soon..." }}
                                        />
                                    )}

                                    {problem.examples ? (
                                        problem.examples.map((ex: any, i: number) => (
                                            <div key={i} className="bg-slate-50 p-4 rounded-lg border border-slate-200 my-4">
                                                <h4 className="font-bold text-slate-900 mb-2">Example {i + 1}:</h4>
                                                <pre className="text-sm font-mono text-slate-600 whitespace-pre-wrap">
                                                    Input: {ex.input}{"\n"}
                                                    Output: {ex.output}
                                                    {ex.explanation && (
                                                        <>{"\n"}Explanation: {ex.explanation}</>
                                                    )}
                                                </pre>
                                            </div>
                                        ))
                                    ) : (
                                        ((problemContent as any)[problem.slug]?.examples || []).map((ex: any, i: number) => (
                                            <div key={i} className="bg-slate-50 p-4 rounded-lg border border-slate-200 my-4">
                                                <h4 className="font-bold text-slate-900 mb-2">Example {i + 1}:</h4>
                                                <pre className="text-sm font-mono text-slate-600 whitespace-pre-wrap">
                                                    Input: {ex.input}{"\n"}
                                                    Output: {ex.output}
                                                    {ex.explanation && (
                                                        <>{"\n"}Explanation: {ex.explanation}</>
                                                    )}
                                                </pre>
                                            </div>
                                        ))
                                    )}
                                </div>
                            </div>
                        )}

                        {
                            activeTab === 'hints' && (
                                <div className="space-y-4 animate-in fade-in duration-300">
                                    {(localHints && localHints.length > 0) ? (
                                        localHints.map((hint, i) => (
                                            <div key={i} className="bg-orange-50/50 border border-orange-100 p-4 rounded-lg">
                                                <h4 className="font-bold text-[#FF5722] text-sm mb-2">Hint {i + 1}</h4>
                                                <p className="text-slate-700 text-sm" dangerouslySetInnerHTML={{ __html: hint }} />
                                            </div>
                                        ))
                                    ) : (
                                        <div className="bg-slate-50 p-6 rounded-lg text-center text-slate-500">
                                            No hints available for this problem yet.
                                        </div>
                                    )}
                                </div>
                            )
                        }

                        {
                            activeTab === 'solutions' && (
                                <div className="space-y-6 animate-in fade-in duration-300">
                                    <div className="bg-slate-900 rounded-xl p-4 overflow-hidden relative group">
                                        <div className="flex justify-between items-center mb-4">
                                            <div className="flex gap-2">
                                                {['python', 'java', 'cpp', 'javascript', 'csharp'].map(lang => (
                                                    <button
                                                        key={lang}
                                                        onClick={() => setSolutionLang(lang)}
                                                        className={`text-xs px-2 py-1 rounded transition-colors uppercase ${solutionLang === lang ? 'bg-[#FF5722] text-white font-bold' : 'text-slate-400 hover:text-white bg-white/5'}`}
                                                    >
                                                        {lang === 'csharp' ? 'C#' : lang === 'cpp' ? 'C++' : lang === 'javascript' ? 'JS' : lang}
                                                    </button>
                                                ))}
                                            </div>
                                            <div className="text-xs text-slate-500 font-mono">
                                                {problem.starter_code ? 'Starter Code' : 'Solution'}
                                            </div>
                                        </div>
                                        <pre className="text-sm font-mono text-slate-300 overflow-x-auto">
                                            <code>{problem.starter_code || (solutions as any)[solutionLang]}</code>
                                        </pre>
                                        <Button size="sm" variant="ghost" className="absolute bottom-4 right-4 text-slate-400 hover:text-white opacity-0 group-hover:opacity-100 transition-opacity">Copy</Button>
                                    </div>

                                    {/* Detailed Explanation Section */}
                                    <div className="space-y-6 pt-4">
                                        {problem.solution ? (
                                            <div className="bg-slate-50 rounded-xl p-6 border border-slate-200">
                                                <h3 className="font-bold text-slate-900 text-lg mb-4 flex items-center gap-2">
                                                    <Star size={18} className="text-yellow-500 fill-yellow-500" />
                                                    Official Solution
                                                </h3>
                                                <div className="prose prose-sm max-w-none text-slate-700" dangerouslySetInnerHTML={{ __html: problem.solution }} />
                                            </div>
                                        ) : (solutionExplanations as any)[problem.slug] ? (
                                            <>
                                                <div className="bg-slate-50 rounded-xl p-6 border border-slate-200">
                                                    <h3 className="font-bold text-slate-900 text-lg mb-4 flex items-center gap-2">
                                                        <Star size={18} className="text-yellow-500 fill-yellow-500" />
                                                        Explanation: {(solutionExplanations as any)[problem.slug].title}
                                                    </h3>

                                                    <div className="space-y-4">
                                                        <div>
                                                            <h4 className="font-bold text-slate-800 mb-2 text-sm uppercase tracking-wider">Intuition</h4>
                                                            <p className="text-slate-700 leading-relaxed text-sm">
                                                                {(solutionExplanations as any)[problem.slug].intuition}
                                                            </p>
                                                        </div>

                                                        <div>
                                                            <h4 className="font-bold text-slate-800 mb-2 text-sm uppercase tracking-wider">Algorithm</h4>
                                                            <ol className="list-decimal list-inside space-y-2 text-slate-700 text-sm marker:text-[#FF5722] marker:font-bold">
                                                                {(solutionExplanations as any)[problem.slug].approach.map((step: string, idx: number) => (
                                                                    <li key={idx} className="pl-2">{step}</li>
                                                                ))}
                                                            </ol>
                                                        </div>
                                                    </div>
                                                </div>

                                                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                                                    <div className="bg-green-50 border border-green-100 p-4 rounded-lg">
                                                        <h4 className="font-bold text-green-800 mb-2 flex items-center gap-2">
                                                            Time Complexity <Badge variant="outline" className="bg-green-100 text-green-700 border-green-200">O(n)</Badge>
                                                        </h4>
                                                        <p className="text-sm text-green-700 leading-relaxed">
                                                            {(solutionExplanations as any)[problem.slug].complexity.time}
                                                        </p>
                                                    </div>
                                                    <div className="bg-blue-50 border border-blue-100 p-4 rounded-lg">
                                                        <h4 className="font-bold text-blue-800 mb-2 flex items-center gap-2">
                                                            Space Complexity <Badge variant="outline" className="bg-blue-100 text-blue-700 border-blue-200">O(n)</Badge>
                                                        </h4>
                                                        <p className="text-sm text-blue-700 leading-relaxed">
                                                            {(solutionExplanations as any)[problem.slug].complexity.space}
                                                        </p>
                                                    </div>
                                                </div>
                                            </>
                                        ) : (
                                            <div className="bg-slate-50 border border-slate-100 p-6 rounded-lg text-center">
                                                <p className="text-slate-500">
                                                    {problem.starter_code ? "Starter Code available above. Full solution explanation coming soon." : "Detailed explanation pending for this problem."}
                                                </p>
                                            </div>
                                        )}
                                    </div>
                                </div >
                            )
                        }

                        {
                            activeTab === 'video' && (
                                <div className="animate-in fade-in duration-300">
                                    {videoId ? (
                                        <div className="bg-black rounded-xl overflow-hidden aspect-video relative group shadow-2xl border border-slate-800">
                                            <iframe
                                                width="100%"
                                                height="100%"
                                                src={`https://www.youtube.com/embed/${videoId}?rel=0&modestbranding=1`}
                                                title="Video Solution"
                                                frameBorder="0"
                                                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                                                allowFullScreen
                                                className="w-full h-full"
                                            ></iframe>
                                        </div>
                                    ) : (
                                        <div className="flex flex-col items-center justify-center py-20 bg-slate-50 rounded-xl border border-slate-100 mb-6">
                                            <div className="bg-slate-100 p-4 rounded-full mb-4">
                                                <Video size={32} className="text-slate-300" />
                                            </div>
                                            <h3 className="text-slate-900 font-bold mb-1">Solution Video Coming Soon</h3>
                                            <p className="text-slate-500 text-sm">We are working on adding an official walkthrough for this problem.</p>
                                        </div>
                                    )}
                                </div>
                            )
                        }

                        {
                            activeTab === 'notes' && (
                                <div className="animate-in fade-in duration-300 h-full flex flex-col">
                                    <div className="bg-yellow-50 border border-yellow-200 rounded-xl p-6 flex-1 min-h-[300px]">
                                        <h3 className="font-bold text-yellow-800 mb-4 flex items-center gap-2"><FileText size={18} /> Personal Notes</h3>
                                        <textarea
                                            className="w-full h-full bg-transparent border-none resize-none focus:ring-0 text-slate-700 placeholder:text-yellow-800/30"
                                            placeholder="Write your intuition, edge cases, or key learnings here..."
                                        ></textarea>
                                    </div>
                                    <div className="flex justify-end mt-4">
                                        <Button className="bg-[#FF5722] hover:bg-[#F4511E]">Save Note</Button>
                                    </div>
                                </div>
                            )
                        }

                        {
                            activeTab === 'companies' && (
                                <div className="animate-in fade-in duration-300">
                                    <div className="bg-blue-50/50 border border-blue-100 p-4 rounded-xl mb-6 flex items-center gap-3">
                                        <div className="h-10 w-10 bg-blue-100 rounded-full flex items-center justify-center text-blue-600">
                                            <Building2 size={20} />
                                        </div>
                                        <div>
                                            <h3 className="font-bold text-slate-800 text-sm">Asked by Top Companies</h3>
                                            <p className="text-xs text-slate-500">Based on recent interview experiences</p>
                                        </div>
                                    </div>

                                    <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-3">
                                        {companiesMock.map(comp => (
                                            <div
                                                key={comp}
                                                onClick={() => onSelectCompany?.(comp)}
                                                className="bg-white border hover:border-[#FF5722] cursor-pointer transition-colors p-3 rounded-lg flex items-center gap-2 group shadow-sm"
                                            >
                                                <div className="h-8 w-8 bg-slate-100 rounded-md flex items-center justify-center text-[10px] font-bold text-slate-500">
                                                    {comp[0]}
                                                </div>
                                                <span className="text-sm font-medium text-slate-700 group-hover:text-[#FF5722]">{comp}</span>
                                            </div>
                                        ))}
                                    </div>
                                </div>
                            )
                        }
                    </div >
                </div >

                {/* Right Sidebar */}
                < div className="w-full lg:w-80 bg-slate-50/50 p-6 space-y-6" >


                    {/* Similar Problems */}
                    <div className="bg-white rounded-xl border border-slate-200 p-4 shadow-sm">
                        <h4 className="font-bold text-slate-800 mb-3 text-sm">Similar Problems</h4>
                        <div className="space-y-2">
                            {[
                                { title: '3Sum', slug: '3sum', difficulty: 'Medium' },
                                { title: '4Sum', slug: '4sum', difficulty: 'Medium' },
                                { title: 'Two Sum II', slug: 'two-sum-ii', difficulty: 'Medium' },
                                { title: 'Subarray Sum Equals K', slug: 'subarray-sum-equals-k', difficulty: 'Medium' }
                            ].map((p, i) => (
                                <div
                                    key={i}
                                    className="flex items-center justify-between group cursor-pointer p-2 hover:bg-slate-50 rounded-lg transition-colors"
                                    onClick={() => onSelectProblem?.(p.slug)}
                                >
                                    <span className="text-sm text-slate-600 group-hover:text-[#FF5722] transition-colors">{p.title}</span>
                                    <Badge variant="outline" className="text-[10px] px-1 py-0 h-5">{p.difficulty}</Badge>
                                </div>
                            ))}
                        </div>
                    </div>

                    {/* Related Topics */}
                    < div className="bg-white rounded-xl border border-slate-200 p-4 shadow-sm" >
                        <h4 className="font-bold text-slate-800 mb-3 text-sm">Related Topics</h4>
                        <div className="flex flex-wrap gap-2">
                            {problem.tags.map(tag => (
                                <Badge key={tag} variant="secondary" className="text-xs bg-slate-100 text-slate-600 hover:bg-slate-200 cursor-pointer">
                                    {tag}
                                </Badge>
                            ))}
                        </div>
                    </div >

                    {/* Stats */}
                    < div className="bg-white rounded-xl border border-slate-200 p-4 shadow-sm" >
                        <h4 className="font-bold text-slate-800 mb-3 text-sm">Platform Stats</h4>
                        <div className="space-y-3">
                            <div>
                                <div className="flex justify-between text-xs text-slate-500 mb-1">
                                    <span>Acceptance Rate</span>
                                    <span className="font-bold text-slate-700">{problem.acceptance_rate || 48.5}%</span>
                                </div>
                                <div className="h-1.5 w-full bg-slate-100 rounded-full overflow-hidden">
                                    <div className="h-full bg-green-500 rounded-full" style={{ width: `${problem.acceptance_rate || 48.5}%` }}></div>
                                </div>
                            </div>
                            <div className="flex justify-between text-xs">
                                <span className="text-slate-500">Difficulty</span>
                                <span className={`font-bold ${problem.difficulty === 'Easy' ? 'text-green-600' :
                                    problem.difficulty === 'Medium' ? 'text-yellow-600' : 'text-red-600'
                                    }`}>{problem.difficulty}</span>
                            </div>
                        </div>
                    </div >

                    <Button
                        className="w-full bg-[#FF5722] hover:bg-[#F4511E]"
                        onClick={() => {
                            const targetUrl = (problem.url && problem.url !== '#') ? problem.url : `https://leetcode.com/problems/${problem.slug}`;
                            window.open(targetUrl, '_blank');
                        }}
                    >
                        Solve Now <ExternalLink size={14} className="ml-2" />
                    </Button>
                </div >
            </div >
        </div >

    );
}
