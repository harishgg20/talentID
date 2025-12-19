
export interface TaxResult {
    taxableIncome: number;
    tax: number;
    cess: number;
    totalTax: number;
    regime: 'New' | 'Old';
}

export const calculateNewRegimeTax = (income: number, salaried: boolean): TaxResult => {
    // New Regime FY 2024-25
    // Standard Deduction: 75,000 for salaried
    let deduction = salaried ? 75000 : 0;
    let taxableIncome = Math.max(0, income - deduction);

    let tax = 0;

    // Rebate u/s 87A: If taxable income <= 7,00,000, tax is 0.
    // Note: The limit is technically slightly higher to account for marginal relief, 
    // but for simple calc we stick to 7L threshold for full rebate.
    if (taxableIncome <= 700000) {
        return { taxableIncome, tax: 0, cess: 0, totalTax: 0, regime: 'New' };
    }

    // Slabs
    if (taxableIncome > 1500000) {
        tax += (taxableIncome - 1500000) * 0.30;
        tax += 300000 * 0.20; // 12-15L
        tax += 200000 * 0.15; // 10-12L
        tax += 300000 * 0.10; // 7-10L
        tax += 400000 * 0.05; // 3-7L
    } else if (taxableIncome > 1200000) {
        tax += (taxableIncome - 1200000) * 0.20;
        tax += 200000 * 0.15;
        tax += 300000 * 0.10;
        tax += 400000 * 0.05;
    } else if (taxableIncome > 1000000) {
        tax += (taxableIncome - 1000000) * 0.15;
        tax += 300000 * 0.10;
        tax += 400000 * 0.05;
    } else if (taxableIncome > 700000) {
        tax += (taxableIncome - 700000) * 0.10;
        tax += 400000 * 0.05;
    } else if (taxableIncome > 300000) {
        tax += (taxableIncome - 300000) * 0.05;
    }

    let cess = tax * 0.04;
    return { taxableIncome, tax, cess, totalTax: tax + cess, regime: 'New' };
};

export const calculateOldRegimeTax = (income: number, salaried: boolean, deductions: number): TaxResult => {
    // Old Regime
    // Standard Deduction: 50,000 for salaried
    let stdDeduction = salaried ? 50000 : 0;
    let totalDeductions = stdDeduction + deductions;
    let taxableIncome = Math.max(0, income - totalDeductions);

    let tax = 0;

    // Rebate u/s 87A: If taxable income <= 5,00,000, tax is 0.
    if (taxableIncome <= 500000) {
        return { taxableIncome, tax: 0, cess: 0, totalTax: 0, regime: 'Old' };
    }

    // Slabs (Assuming < 60 years age)
    if (taxableIncome > 1000000) {
        tax += (taxableIncome - 1000000) * 0.30;
        tax += 500000 * 0.20; // 5-10L
        tax += 250000 * 0.05; // 2.5-5L
    } else if (taxableIncome > 500000) {
        tax += (taxableIncome - 500000) * 0.20;
        tax += 250000 * 0.05;
    } else if (taxableIncome > 250000) {
        tax += (taxableIncome - 250000) * 0.05;
    }

    let cess = tax * 0.04;
    return { taxableIncome, tax, cess, totalTax: tax + cess, regime: 'Old' };
};
