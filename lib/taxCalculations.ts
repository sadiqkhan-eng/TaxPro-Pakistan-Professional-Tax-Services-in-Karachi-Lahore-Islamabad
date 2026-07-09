export interface TaxSlab {
  min: number;
  max: number | null;
  rate: number;
  fixedAmount: number;
}

export const taxSlabsFY2024_25: TaxSlab[] = [
  { min: 0, max: 600000, rate: 0, fixedAmount: 0 },
  { min: 600001, max: 1200000, rate: 2.5, fixedAmount: 0 },
  { min: 1200001, max: 2400000, rate: 12.5, fixedAmount: 15000 },
  { min: 2400001, max: 3600000, rate: 20, fixedAmount: 165000 },
  { min: 3600001, max: 6000000, rate: 25, fixedAmount: 405000 },
  { min: 6000001, max: 12000000, rate: 32.5, fixedAmount: 1005000 },
  { min: 12000001, max: null, rate: 35, fixedAmount: 2955000 },
];

export interface TaxCalculationResult {
  grossIncome: number;
  taxableIncome: number;
  totalTax: number;
  netIncome: number;
  effectiveRate: number;
  breakdown: {
    slab: string;
    amount: number;
    rate: number;
    tax: number;
  }[];
}

export function calculateIncomeTax(
  grossIncome: number,
  deductions: number = 0
): TaxCalculationResult {
  const taxableIncome = Math.max(0, grossIncome - deductions);
  let totalTax = 0;
  const breakdown: TaxCalculationResult['breakdown'] = [];

  for (let i = 0; i < taxSlabsFY2024_25.length; i++) {
    const slab = taxSlabsFY2024_25[i];
    const slabMin = slab.min;
    const slabMax = slab.max || Infinity;

    if (taxableIncome > slabMin) {
      const taxableInSlab = Math.min(taxableIncome, slabMax) - slabMin;
      const taxInSlab = (taxableInSlab * slab.rate) / 100;

      if (taxableInSlab > 0) {
        totalTax += taxInSlab;
        breakdown.push({
          slab: `${formatCurrency(slabMin)} - ${
            slabMax === Infinity ? 'Above' : formatCurrency(slabMax)
          }`,
          amount: taxableInSlab,
          rate: slab.rate,
          tax: taxInSlab,
        });
      }
    }
  }

  const netIncome = grossIncome - totalTax;
  const effectiveRate = grossIncome > 0 ? (totalTax / grossIncome) * 100 : 0;

  return {
    grossIncome,
    taxableIncome,
    totalTax,
    netIncome,
    effectiveRate,
    breakdown,
  };
}

export function formatCurrency(amount: number): string {
  return new Intl.NumberFormat('en-PK', {
    style: 'currency',
    currency: 'PKR',
    minimumFractionDigits: 0,
    maximumFractionDigits: 0,
  }).format(amount);
}

export function formatNumber(num: number): string {
  return new Intl.NumberFormat('en-PK').format(num);
}
