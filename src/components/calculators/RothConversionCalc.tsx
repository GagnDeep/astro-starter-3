import React, { useState } from 'react';
import { TAX_YEAR_DATA } from '../../data/financialRules';

export const RothConversionCalc: React.FC = () => {
  const [taxableIncome, setTaxableIncome] = useState<number>(140000);
  const [filingStatus, setFilingStatus] = useState<'single' | 'mfj'>('mfj');
  const [conversionAmount, setConversionAmount] = useState<number>(50000);
  const [currentTaxRate, setCurrentTaxRate] = useState<number>(22);
  const [projectedFutureTaxRate, setProjectedFutureTaxRate] = useState<number>(28);
  const [yearsToGrowth, setYearsToGrowth] = useState<number>(15);
  const [investmentReturnRate, setInvestmentReturnRate] = useState<number>(6.5);

  // 2025 Tax Brackets (approximate marginal thresholds for demo modeling)
  const mfjBrackets = [
    { cap: 23200, rate: 10 },
    { cap: 94300, rate: 12 },
    { cap: 201050, rate: 22 },
    { cap: 383900, rate: 24 },
    { cap: 487450, rate: 32 },
    { cap: 731200, rate: 35 },
    { cap: Infinity, rate: 37 }
  ];

  const singleBrackets = [
    { cap: 11600, rate: 10 },
    { cap: 47150, rate: 12 },
    { cap: 100525, rate: 22 },
    { cap: 191950, rate: 24 },
    { cap: 243725, rate: 32 },
    { cap: 609350, rate: 35 },
    { cap: Infinity, rate: 37 }
  ];

  const brackets = filingStatus === 'mfj' ? mfjBrackets : singleBrackets;

  // Immediate Conversion Tax Outlay
  const conversionTaxPaid = conversionAmount * (currentTaxRate / 100);

  // Future Roth Growth Value (Tax-Free)
  const rothFutureValue = conversionAmount * Math.pow(1 + investmentReturnRate / 100, yearsToGrowth);

  // Future Traditional Value (Taxable at future rate)
  const traditionalFutureGross = conversionAmount * Math.pow(1 + investmentReturnRate / 100, yearsToGrowth);
  const traditionalFutureTax = traditionalFutureGross * (projectedFutureTaxRate / 100);
  const traditionalFutureNet = traditionalFutureGross - traditionalFutureTax;

  // Net Gain of Roth Conversion
  const netRothAdvantage = rothFutureValue - traditionalFutureNet - conversionTaxPaid;

  // Medicare IRMAA Bracket Check
  const postConversionMagi = taxableIncome + conversionAmount;
  const irmaaBrackets = filingStatus === 'mfj'
    ? TAX_YEAR_DATA.medicareIrmaa2025.mfjBrackets
    : TAX_YEAR_DATA.medicareIrmaa2025.singleBrackets;

  let irmaaTriggered = false;
  let irmaaMonthlySurcharge = 0;

  for (let i = 0; i < irmaaBrackets.length; i++) {
    if (postConversionMagi > irmaaBrackets[i].magiMax) {
      irmaaTriggered = true;
      irmaaMonthlySurcharge = irmaaBrackets[i + 1]?.partBMonthly ? irmaaBrackets[i + 1].partBMonthly - 185.0 : 0;
    }
  }

  return (
    <div className="bg-white rounded-lg border border-slate-200 shadow-sm p-6 sm:p-8 my-6">
      <div className="border-b border-slate-200 pb-4 mb-6">
        <span className="text-xs font-bold uppercase tracking-wider px-2.5 py-1 rounded bg-emerald-100 text-emerald-900 border border-emerald-300">
          Analytical Engine • Model #2
        </span>
        <h2 className="font-serif text-2xl font-bold text-slate-900 mt-2">
          Roth Conversion Tax Bracket & IRMAA Surcharge Analyzer
        </h2>
        <p className="text-xs text-slate-600 mt-1">
          Evaluate upfront conversion income tax vs. multi-decade tax-free Roth accumulation and Medicare surcharge thresholds.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        {/* Controls */}
        <div className="lg:col-span-5 space-y-4">
          <div>
            <label className="block text-xs font-bold text-slate-700 mb-1">Filing Status</label>
            <select
              value={filingStatus}
              onChange={(e) => setFilingStatus(e.target.value as 'single' | 'mfj')}
              className="w-full px-3 py-2 text-sm border border-slate-300 rounded text-slate-900 bg-white"
            >
              <option value="mfj">Married Filing Jointly (MFJ)</option>
              <option value="single">Single / Head of Household</option>
            </select>
          </div>

          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className="block text-xs font-bold text-slate-700 mb-1">Base Taxable Income ($)</label>
              <input
                type="number"
                step={5000}
                value={taxableIncome}
                onChange={(e) => setTaxableIncome(Number(e.target.value))}
                className="w-full px-3 py-2 text-sm border border-slate-300 rounded font-mono"
              />
            </div>
            <div>
              <label className="block text-xs font-bold text-slate-700 mb-1">Roth Conversion Amount ($)</label>
              <input
                type="number"
                step={5000}
                value={conversionAmount}
                onChange={(e) => setConversionAmount(Number(e.target.value))}
                className="w-full px-3 py-2 text-sm border border-slate-300 rounded font-mono"
              />
            </div>
          </div>

          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className="block text-xs font-bold text-slate-700 mb-1">Current Tax Bracket (%)</label>
              <input
                type="number"
                value={currentTaxRate}
                onChange={(e) => setCurrentTaxRate(Number(e.target.value))}
                className="w-full px-3 py-2 text-sm border border-slate-300 rounded font-mono"
              />
            </div>
            <div>
              <label className="block text-xs font-bold text-slate-700 mb-1">Projected Retirement Tax Rate (%)</label>
              <input
                type="number"
                value={projectedFutureTaxRate}
                onChange={(e) => setProjectedFutureTaxRate(Number(e.target.value))}
                className="w-full px-3 py-2 text-sm border border-slate-300 rounded font-mono"
              />
            </div>
          </div>

          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className="block text-xs font-bold text-slate-700 mb-1">Growth Horizon (Years)</label>
              <input
                type="number"
                value={yearsToGrowth}
                onChange={(e) => setYearsToGrowth(Number(e.target.value))}
                className="w-full px-3 py-2 text-sm border border-slate-300 rounded font-mono"
              />
            </div>
            <div>
              <label className="block text-xs font-bold text-slate-700 mb-1">Est. Return (%/yr)</label>
              <input
                type="number"
                step={0.5}
                value={investmentReturnRate}
                onChange={(e) => setInvestmentReturnRate(Number(e.target.value))}
                className="w-full px-3 py-2 text-sm border border-slate-300 rounded font-mono"
              />
            </div>
          </div>
        </div>

        {/* Results */}
        <div className="lg:col-span-7 flex flex-col justify-between space-y-4">
          <div className="p-5 bg-slate-900 text-white rounded-lg border border-slate-800 space-y-4">
            <h3 className="text-xs font-bold uppercase tracking-wider text-slate-400 border-b border-slate-800 pb-2">
              Conversion Tradeoff Comparison
            </h3>

            <div className="grid grid-cols-2 gap-4 text-xs">
              <div className="p-3 bg-slate-950 rounded border border-slate-800">
                <span className="text-slate-400 block mb-1">Immediate Tax Bill</span>
                <span className="text-xl font-mono font-bold text-amber-400">${Math.round(conversionTaxPaid).toLocaleString()}</span>
                <span className="text-[10px] text-slate-500 block mt-1">Paid from taxable cash funds</span>
              </div>
              <div className="p-3 bg-slate-950 rounded border border-slate-800">
                <span className="text-slate-400 block mb-1">Net Roth Benefit at Yr {yearsToGrowth}</span>
                <span className={`text-xl font-mono font-bold ${netRothAdvantage > 0 ? 'text-emerald-400' : 'text-red-400'}`}>
                  ${Math.round(netRothAdvantage).toLocaleString()}
                </span>
                <span className="text-[10px] text-slate-500 block mt-1">Compared to un-converted Traditional IRA</span>
              </div>
            </div>

            <div className="p-3 bg-slate-950 rounded border border-slate-800 text-xs space-y-1.5">
              <div className="flex justify-between text-slate-300">
                <span>Tax-Free Roth Future Value (Yr {yearsToGrowth}):</span>
                <span className="font-mono font-bold text-emerald-300">${Math.round(rothFutureValue).toLocaleString()}</span>
              </div>
              <div className="flex justify-between text-slate-400">
                <span>Net Traditional IRA Value (After Future {projectedFutureTaxRate}% Tax):</span>
                <span className="font-mono">${Math.round(traditionalFutureNet).toLocaleString()}</span>
              </div>
            </div>

            {/* IRMAA Warning Box */}
            {irmaaTriggered && (
              <div className="p-3 bg-amber-950/80 border border-amber-700 rounded text-amber-200 text-xs">
                ⚠️ <strong>IRMAA Surcharge Caution:</strong> Total MAGI post-conversion is ${postConversionMagi.toLocaleString()}. This triggers an estimated Medicare Part B surcharge of +${irmaaMonthlySurcharge.toFixed(2)}/month per person if within 2 years of Medicare age (65+).
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};
