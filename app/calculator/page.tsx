'use client';

import { useState } from 'react';
import Container from '@/components/ui/Container';
import Card from '@/components/ui/Card';
import Button from '@/components/ui/Button';
import {
  calculateIncomeTax,
  formatCurrency,
  formatNumber,
  type TaxCalculationResult,
} from '@/lib/taxCalculations';

export default function TaxCalculator() {
  const [income, setIncome] = useState('');
  const [deductions, setDeductions] = useState('');
  const [result, setResult] = useState<TaxCalculationResult | null>(null);

  const handleCalculate = () => {
    const grossIncome = parseFloat(income.replace(/,/g, '')) || 0;
    const totalDeductions = parseFloat(deductions.replace(/,/g, '')) || 0;

    if (grossIncome > 0) {
      const calculation = calculateIncomeTax(grossIncome, totalDeductions);
      setResult(calculation);
    }
  };

  const handleReset = () => {
    setIncome('');
    setDeductions('');
    setResult(null);
  };

  const formatInputValue = (value: string) => {
    const num = value.replace(/,/g, '');
    if (!num || isNaN(Number(num))) return '';
    return formatNumber(Number(num));
  };

  return (
    <div className="py-12 bg-zinc-50 dark:bg-zinc-950">
      <Container size="md">
        <div className="mb-8">
          <h1 className="text-4xl font-bold text-zinc-900 dark:text-white mb-4">
            Pakistan Income Tax Calculator
          </h1>
          <p className="text-xl text-zinc-600 dark:text-zinc-400">
            Calculate your income tax liability for FY 2024-25 based on latest FBR tax slabs
          </p>
        </div>

        <div className="grid lg:grid-cols-2 gap-8">
          <Card>
            <h2 className="text-2xl font-semibold text-zinc-900 dark:text-white mb-6">
              Enter Your Details
            </h2>

            <div className="space-y-6">
              <div>
                <label className="block text-sm font-medium text-zinc-700 dark:text-zinc-300 mb-2">
                  Annual Gross Income (PKR) *
                </label>
                <input
                  type="text"
                  value={income}
                  onChange={(e) => {
                    const formatted = formatInputValue(e.target.value);
                    setIncome(formatted);
                  }}
                  placeholder="e.g., 2,000,000"
                  className="w-full px-4 py-3 border border-zinc-300 dark:border-zinc-700 rounded-lg focus:ring-2 focus:ring-emerald-500 focus:border-transparent dark:bg-zinc-800 dark:text-white"
                />
                <p className="text-xs text-zinc-500 dark:text-zinc-400 mt-1">
                  Your total annual income before deductions
                </p>
              </div>

              <div>
                <label className="block text-sm font-medium text-zinc-700 dark:text-zinc-300 mb-2">
                  Total Deductions (PKR)
                </label>
                <input
                  type="text"
                  value={deductions}
                  onChange={(e) => {
                    const formatted = formatInputValue(e.target.value);
                    setDeductions(formatted);
                  }}
                  placeholder="e.g., 100,000"
                  className="w-full px-4 py-3 border border-zinc-300 dark:border-zinc-700 rounded-lg focus:ring-2 focus:ring-emerald-500 focus:border-transparent dark:bg-zinc-800 dark:text-white"
                />
                <p className="text-xs text-zinc-500 dark:text-zinc-400 mt-1">
                  Allowable deductions (donations, investments, etc.)
                </p>
              </div>

              <div className="flex gap-4">
                <Button onClick={handleCalculate} className="flex-1">
                  Calculate Tax
                </Button>
                <Button onClick={handleReset} variant="secondary">
                  Reset
                </Button>
              </div>
            </div>

            <div className="mt-8 p-4 bg-blue-50 dark:bg-blue-950 rounded-lg">
              <h3 className="font-semibold text-blue-900 dark:text-blue-100 mb-2">
                FY 2024-25 Tax Slabs
              </h3>
              <ul className="text-sm text-blue-800 dark:text-blue-200 space-y-1">
                <li>• Up to PKR 600,000: 0%</li>
                <li>• PKR 600,001 - 1,200,000: 2.5%</li>
                <li>• PKR 1,200,001 - 2,400,000: 12.5%</li>
                <li>• PKR 2,400,001 - 3,600,000: 20%</li>
                <li>• PKR 3,600,001 - 6,000,000: 25%</li>
                <li>• PKR 6,000,001 - 12,000,000: 32.5%</li>
                <li>• Above PKR 12,000,000: 35%</li>
              </ul>
            </div>
          </Card>

          <div className="space-y-6">
            {result ? (
              <>
                <Card className="bg-gradient-to-br from-emerald-50 to-emerald-100 dark:from-emerald-950 dark:to-emerald-900 border-emerald-200 dark:border-emerald-800">
                  <h2 className="text-2xl font-semibold text-emerald-900 dark:text-emerald-100 mb-6">
                    Tax Calculation Result
                  </h2>

                  <div className="space-y-4">
                    <div className="flex justify-between items-center pb-4 border-b border-emerald-200 dark:border-emerald-800">
                      <span className="text-emerald-700 dark:text-emerald-300">
                        Gross Income
                      </span>
                      <span className="text-xl font-semibold text-emerald-900 dark:text-emerald-100">
                        {formatCurrency(result.grossIncome)}
                      </span>
                    </div>

                    <div className="flex justify-between items-center pb-4 border-b border-emerald-200 dark:border-emerald-800">
                      <span className="text-emerald-700 dark:text-emerald-300">
                        Taxable Income
                      </span>
                      <span className="text-xl font-semibold text-emerald-900 dark:text-emerald-100">
                        {formatCurrency(result.taxableIncome)}
                      </span>
                    </div>

                    <div className="flex justify-between items-center pb-4 border-b border-emerald-200 dark:border-emerald-800">
                      <span className="text-emerald-700 dark:text-emerald-300">
                        Total Tax Liability
                      </span>
                      <span className="text-2xl font-bold text-emerald-900 dark:text-emerald-100">
                        {formatCurrency(result.totalTax)}
                      </span>
                    </div>

                    <div className="flex justify-between items-center pb-4 border-b border-emerald-200 dark:border-emerald-800">
                      <span className="text-emerald-700 dark:text-emerald-300">
                        Net Income
                      </span>
                      <span className="text-xl font-semibold text-emerald-900 dark:text-emerald-100">
                        {formatCurrency(result.netIncome)}
                      </span>
                    </div>

                    <div className="flex justify-between items-center">
                      <span className="text-emerald-700 dark:text-emerald-300">
                        Effective Tax Rate
                      </span>
                      <span className="text-xl font-semibold text-emerald-900 dark:text-emerald-100">
                        {result.effectiveRate.toFixed(2)}%
                      </span>
                    </div>
                  </div>
                </Card>

                {result.breakdown.length > 0 && (
                  <Card>
                    <h3 className="text-xl font-semibold text-zinc-900 dark:text-white mb-4">
                      Tax Breakdown by Slab
                    </h3>
                    <div className="space-y-3">
                      {result.breakdown.map((item, index) => (
                        <div
                          key={index}
                          className="p-4 bg-zinc-50 dark:bg-zinc-800 rounded-lg"
                        >
                          <div className="flex justify-between items-start mb-2">
                            <span className="text-sm font-medium text-zinc-700 dark:text-zinc-300">
                              {item.slab}
                            </span>
                            <span className="text-sm font-semibold text-emerald-600 dark:text-emerald-400">
                              {item.rate}%
                            </span>
                          </div>
                          <div className="flex justify-between items-center text-sm">
                            <span className="text-zinc-600 dark:text-zinc-400">
                              Taxable: {formatCurrency(item.amount)}
                            </span>
                            <span className="font-semibold text-zinc-900 dark:text-white">
                              Tax: {formatCurrency(item.tax)}
                            </span>
                          </div>
                        </div>
                      ))}
                    </div>
                  </Card>
                )}
              </>
            ) : (
              <Card className="h-full flex items-center justify-center">
                <div className="text-center py-12">
                  <div className="w-16 h-16 bg-emerald-100 dark:bg-emerald-950 rounded-full flex items-center justify-center mx-auto mb-4">
                    <svg
                      className="w-8 h-8 text-emerald-600 dark:text-emerald-400"
                      fill="none"
                      stroke="currentColor"
                      viewBox="0 0 24 24"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth={2}
                        d="M9 7h6m0 10v-3m-3 3h.01M9 17h.01M9 14h.01M12 14h.01M15 11h.01M12 11h.01M9 11h.01M7 21h10a2 2 0 002-2V5a2 2 0 00-2-2H7a2 2 0 00-2 2v14a2 2 0 002 2z"
                      />
                    </svg>
                  </div>
                  <h3 className="text-lg font-semibold text-zinc-900 dark:text-white mb-2">
                    Ready to Calculate
                  </h3>
                  <p className="text-zinc-600 dark:text-zinc-400">
                    Enter your income details and click Calculate Tax to see your results
                  </p>
                </div>
              </Card>
            )}
          </div>
        </div>

        <Card className="mt-8 bg-amber-50 dark:bg-amber-950 border-amber-200 dark:border-amber-800">
          <div className="flex gap-4">
            <div className="flex-shrink-0">
              <svg
                className="w-6 h-6 text-amber-600 dark:text-amber-400"
                fill="currentColor"
                viewBox="0 0 20 20"
              >
                <path
                  fillRule="evenodd"
                  d="M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-7-4a1 1 0 11-2 0 1 1 0 012 0zM9 9a1 1 0 000 2v3a1 1 0 001 1h1a1 1 0 100-2v-3a1 1 0 00-1-1H9z"
                  clipRule="evenodd"
                />
              </svg>
            </div>
            <div>
              <h4 className="font-semibold text-amber-900 dark:text-amber-100 mb-1">
                Disclaimer
              </h4>
              <p className="text-sm text-amber-800 dark:text-amber-200">
                This calculator provides estimates based on FY 2024-25 tax slabs. Actual tax
                liability may vary based on your specific circumstances, exemptions, and other
                factors. For accurate filing, consult with a certified tax professional.
              </p>
            </div>
          </div>
        </Card>
      </Container>
    </div>
  );
}
