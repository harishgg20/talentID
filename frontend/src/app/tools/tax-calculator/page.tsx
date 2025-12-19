
"use client";

import { useState, useEffect } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Button } from "@/components/ui/button";
import { Switch } from "@/components/ui/switch";
import { calculateNewRegimeTax, calculateOldRegimeTax, TaxResult } from "@/lib/taxUtils";
import { Info, Calculator, Download, CheckCircle, XCircle, ArrowRight } from "lucide-react";
import { Badge } from "@/components/ui/badge";

export default function TaxCalculatorPage() {
    const [income, setIncome] = useState<number>(0);
    const [isSalaried, setIsSalaried] = useState<boolean>(true);

    // Deductions for Old Regime
    const [section80C, setSection80C] = useState<number>(0); // Max 1.5L
    const [section80D, setSection80D] = useState<number>(0); // Health Insurance
    const [hra, setHra] = useState<number>(0);
    const [otherDeductions, setOtherDeductions] = useState<number>(0);

    const [newRegime, setNewRegime] = useState<TaxResult | null>(null);
    const [oldRegime, setOldRegime] = useState<TaxResult | null>(null);

    const handleCalculate = () => {
        const totalOldDeductions = Math.min(section80C, 150000) + section80D + hra + otherDeductions;

        const newTax = calculateNewRegimeTax(income, isSalaried);
        const oldTax = calculateOldRegimeTax(income, isSalaried, totalOldDeductions);

        setNewRegime(newTax);
        setOldRegime(oldTax);
    };

    // Auto-calculate on changes
    useEffect(() => {
        handleCalculate();
    }, [income, isSalaried, section80C, section80D, hra, otherDeductions]);

    const formatCurrency = (amount: number) => {
        return new Intl.NumberFormat('en-IN', {
            style: 'currency',
            currency: 'INR',
            maximumFractionDigits: 0
        }).format(amount);
    };

    return (
        <div className="min-h-screen bg-slate-50 pb-20">
            {/* Header */}
            <div className="bg-[#FF5722] text-white py-16 relative overflow-hidden">
                <div className="container max-w-6xl relative z-10 text-center">
                    <Badge className="bg-white/20 hover:bg-white/30 text-white mb-4">Updated for FY 2024-25</Badge>
                    <h1 className="text-4xl md:text-5xl font-bold mb-4">
                        Calculate Your <span className="text-yellow-300">Income Tax</span>
                    </h1>
                    <p className="text-lg text-orange-100 max-w-2xl mx-auto">
                        Prevention calculate with new tax slabs, ₹75,000 standard deduction, and New vs Old comparison.
                        Get locked, accurate results.
                    </p>
                </div>
            </div>

            <div className="container max-w-6xl -mt-10 px-4 relative z-20">
                <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">

                    {/* Left: Calculator Input */}
                    <div className="lg:col-span-2 space-y-6">
                        <Card className="border-none shadow-xl">
                            <CardHeader className="bg-white border-b border-slate-100 pb-4">
                                <CardTitle className="flex items-center gap-2 text-[#FF5722]">
                                    <Calculator size={24} /> Enter Your Details
                                </CardTitle>
                            </CardHeader>
                            <CardContent className="p-6 space-y-6">
                                <div className="space-y-4">
                                    <div className="flex items-center justify-between bg-slate-50 p-4 rounded-lg border border-slate-200">
                                        <div className="space-y-0.5">
                                            <Label className="text-base font-semibold">Salaried Employee?</Label>
                                            <p className="text-xs text-slate-500">Enables Standard Deduction (₹75k New / ₹50k Old)</p>
                                        </div>
                                        <Switch checked={isSalaried} onCheckedChange={setIsSalaried} />
                                    </div>

                                    <div className="space-y-2">
                                        <Label htmlFor="income" className="text-base font-semibold">Total Annual Income (₹)</Label>
                                        <Input
                                            id="income"
                                            type="number"
                                            placeholder="e.g. 1200000"
                                            value={income || ''}
                                            onChange={(e) => setIncome(Number(e.target.value))}
                                            className="h-12 text-lg border-slate-300"
                                        />
                                    </div>

                                    {/* Deductions (Old Regime Focus) */}
                                    <div className="bg-blue-50/50 p-4 rounded-lg border border-blue-100 space-y-4">
                                        <div className="flex items-center gap-2 mb-2">
                                            <Info size={16} className="text-blue-500" />
                                            <h3 className="font-semibold text-blue-800">Deductions (For Old Regime Comparison)</h3>
                                        </div>

                                        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                                            <div className="space-y-2">
                                                <Label className="text-sm">Section 80C (Max 1.5L)</Label>
                                                <Input type="number" placeholder="ELSS, PF, LIC" value={section80C || ''} onChange={(e) => setSection80C(Number(e.target.value))} className="bg-white" />
                                            </div>
                                            <div className="space-y-2">
                                                <Label className="text-sm">Section 80D (Health)</Label>
                                                <Input type="number" placeholder="Premium" value={section80D || ''} onChange={(e) => setSection80D(Number(e.target.value))} className="bg-white" />
                                            </div>
                                            <div className="space-y-2">
                                                <Label className="text-sm">HRA Exemption</Label>
                                                <Input type="number" placeholder="Rent Paid - 10% Basic" value={hra || ''} onChange={(e) => setHra(Number(e.target.value))} className="bg-white" />
                                            </div>
                                            <div className="space-y-2">
                                                <Label className="text-sm">Other Deductions</Label>
                                                <Input type="number" placeholder="NPS, Loans" value={otherDeductions || ''} onChange={(e) => setOtherDeductions(Number(e.target.value))} className="bg-white" />
                                            </div>
                                        </div>
                                    </div>

                                    <Button className="w-full h-12 text-lg bg-[#FF5722] hover:bg-[#F4511E]" onClick={handleCalculate}>
                                        Calculate Tax <ArrowRight className="ml-2 h-5 w-5" />
                                    </Button>
                                </div>
                            </CardContent>
                        </Card>

                        {/* Stats / Tables */}
                        <div className="bg-white rounded-xl shadow-md p-6 border border-slate-100">
                            <h3 className="text-lg font-bold mb-4">Tax Slabs FY 2024-25 (New Regime)</h3>
                            <div className="overflow-x-auto">
                                <table className="w-full text-sm text-left">
                                    <thead className="text-xs text-slate-500 uppercase bg-slate-50">
                                        <tr>
                                            <th className="px-4 py-3">Income Range</th>
                                            <th className="px-4 py-3">Tax Rate</th>
                                        </tr>
                                    </thead>
                                    <tbody className="divide-y divide-slate-100">
                                        <tr><td className="px-4 py-3">0 - 3,00,000</td><td className="px-4 py-3">Nil</td></tr>
                                        <tr><td className="px-4 py-3">3,00,001 - 7,00,000</td><td className="px-4 py-3">5%</td></tr>
                                        <tr><td className="px-4 py-3">7,00,001 - 10,00,000</td><td className="px-4 py-3">10%</td></tr>
                                        <tr><td className="px-4 py-3">10,00,001 - 12,00,000</td><td className="px-4 py-3">15%</td></tr>
                                        <tr><td className="px-4 py-3">12,00,001 - 15,00,000</td><td className="px-4 py-3">20%</td></tr>
                                        <tr><td className="px-4 py-3">Above 15,00,000</td><td className="px-4 py-3">30%</td></tr>
                                    </tbody>
                                </table>
                            </div>
                        </div>
                    </div>

                    {/* Right: Results Summary */}
                    <div className="space-y-6">
                        <Card className="border-none shadow-xl bg-slate-900 text-white overflow-hidden">
                            <CardHeader className="bg-white/5 border-b border-white/10 pb-4">
                                <CardTitle className="text-xl">Tax Summary</CardTitle>
                            </CardHeader>
                            <CardContent className="p-6 space-y-8">

                                {/* Comparison Cards */}
                                <div className={`p-4 rounded-xl border ${newRegime && oldRegime && newRegime.totalTax <= oldRegime.totalTax ? 'bg-green-500/10 border-green-500/50' : 'bg-white/5 border-white/10'}`}>
                                    <div className="flex justify-between items-start mb-2">
                                        <h4 className="font-bold text-lg text-white">New Regime</h4>
                                        {newRegime && oldRegime && newRegime.totalTax <= oldRegime.totalTax && <Badge className="bg-green-500">Recommended</Badge>}
                                    </div>
                                    <div className="text-3xl font-bold mb-1">{newRegime ? formatCurrency(newRegime.totalTax) : '₹0'}</div>
                                    <p className="text-xs text-slate-400">Tax Payable</p>
                                </div>

                                <div className={`p-4 rounded-xl border ${oldRegime && newRegime && oldRegime.totalTax < newRegime.totalTax ? 'bg-green-500/10 border-green-500/50' : 'bg-white/5 border-white/10'}`}>
                                    <div className="flex justify-between items-start mb-2">
                                        <h4 className="font-bold text-lg text-slate-300">Old Regime</h4>
                                        {oldRegime && newRegime && oldRegime.totalTax < newRegime.totalTax && <Badge className="bg-green-500">Recommended</Badge>}
                                    </div>
                                    <div className="text-2xl font-bold mb-1 text-slate-300">{oldRegime ? formatCurrency(oldRegime.totalTax) : '₹0'}</div>
                                    <p className="text-xs text-slate-500">Tax Payable</p>
                                </div>

                                <div className="pt-4 border-t border-white/10 space-y-2 text-sm">
                                    <div className="flex justify-between">
                                        <span className="text-slate-400">New Regime Savings:</span>
                                        <span className="font-bold text-green-400">
                                            {oldRegime && newRegime && oldRegime.totalTax > newRegime.totalTax
                                                ? formatCurrency(oldRegime.totalTax - newRegime.totalTax)
                                                : '₹0'}
                                        </span>
                                    </div>
                                </div>

                                <Button className="w-full bg-white text-slate-900 hover:bg-slate-100">
                                    <Download className="mr-2 h-4 w-4" /> Download Report
                                </Button>
                            </CardContent>
                        </Card>

                        {/* Quick Insights */}
                        <Card className="border-none shadow-md">
                            <CardContent className="p-6 space-y-4">
                                <div className="flex items-start gap-3">
                                    <CheckCircle className="text-green-500 mt-1 flex-shrink-0" size={18} />
                                    <p className="text-sm text-slate-600">Standard Deduction of <strong>₹75,000</strong> applied automatically in New Regime.</p>
                                </div>
                                <div className="flex items-start gap-3">
                                    <CheckCircle className="text-green-500 mt-1 flex-shrink-0" size={18} />
                                    <p className="text-sm text-slate-600">Zero Tax for income up to <strong>₹7 Lakhs</strong> (New Regime).</p>
                                </div>
                            </CardContent>
                        </Card>
                    </div>

                </div>
            </div>
        </div>
    );
}
