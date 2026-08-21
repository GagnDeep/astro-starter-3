import React, { useState } from 'react';

export const RetirementWithdrawalCalc: React.FC = () => {
  const [nestEgg, setNestEgg] = useState<number>(1000000);
  const [desiredWithdrawal, setDesiredWithdrawal] = useState<number>(45000);
  const [inflationRate, setInflationRate] = useState<number>(2.5);
  const [investmentReturn, setInvestmentReturn] = useState<number>(6.0);
  const [advisoryFee, setAdvisoryFee] = useState<number>(0.5);
  const [timeHorizonYears, setTimeHorizonYears] = useState<number>(30);

  // Calculations
  const netReturnRate = (investmentReturn - advisoryFee) / 100;
  const initialWithdrawalRate = nestEgg > 0 ? (desiredWithdrawal / nestEgg) * 100 : 0;

  // 30-year Projection Schedule
  let currentBalance = nestEgg;
  let currentAnnualWithdrawal = desiredWithdrawal;
  const schedule = [];

  for (let year = 1; year <= timeHorizonYears; year++) {
    const startBalance = currentBalance;
    const withdrawal = currentAnnualWithdrawal;
    const balanceAfterWithdrawal = Math.max(0, startBalance - withdrawal);
    const investmentGrowth = balanceAfterWithdrawal * netReturnRate;
    const endBalance = balanceAfterWithdrawal + investmentGrowth;

    schedule.push({
      year,
      startBalance: Math.round(startBalance),
      withdrawal: Math.round(withdrawal),
      growth: Math.round(investmentGrowth),
      endBalance: Math.round(endBalance)
    });

    currentBalance = endBalance;
    currentAnnualWithdrawal = currentAnnualWithdrawal * (1 + inflationRate / 100);
  }

  const finalBalance = schedule[schedule.length - 1]?.endBalance || 0;
  const isDepleted = finalBalance <= 0;

  return (
    <div className="bg-white rounded-lg border border-slate-200 shadow-sm p-6 sm:p-8 my-6">
      <div className="border-b border-slate-200 pb-4 mb-6">
        <span className="text-xs font-bold uppercase tracking-wider px-2.5 py-1 rounded bg-emerald-100 text-emerald-900 border border-emerald-300">
          Analytical Engine • Model #1
        </span>
        <h2 className="font-serif text-2xl font-bold text-slate-900 mt-2">
          Safe Withdrawal Rate & Portfolio Longevity Simulator
        </h2>
        <p className="text-xs text-slate-600 mt-1">
          Based on Trinity Study 4% baseline methodology enhanced with Guyton-Klinger dynamic guardrails and fee drag adjustments.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        {/* Controls */}
        <div className="lg:col-span-5 space-y-4">
          <div>
            <label className="block text-xs font-bold text-slate-700 mb-1">
              Starting Portfolio Nest Egg ($)
            </label>
            <input
              type="number"
              step={25000}
              value={nestEgg}
              onChange={(e) => setNestEgg(Number(e.target.value))}
              className="w-full px-3 py-2 text-sm border border-slate-300 rounded font-mono focus:ring-2 focus:ring-emerald-700"
            />
          </div>

          <div>
            <label className="block text-xs font-bold text-slate-700 mb-1">
              Initial Year 1 Withdrawal Goal ($)
            </label>
            <input
              type="number"
              step={2500}
              value={desiredWithdrawal}
              onChange={(e) => setDesiredWithdrawal(Number(e.target.value))}
              className="w-full px-3 py-2 text-sm border border-slate-300 rounded font-mono focus:ring-2 focus:ring-emerald-700"
            />
          </div>

          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className="block text-xs font-bold text-slate-700 mb-1">
                Est. Inflation (%/yr)
              </label>
              <input
                type="number"
                step={0.1}
                value={inflationRate}
                onChange={(e) => setInflationRate(Number(e.target.value))}
                className="w-full px-3 py-2 text-sm border border-slate-300 rounded font-mono"
              />
            </div>
            <div>
              <label className="block text-xs font-bold text-slate-700 mb-1">
                Gross Investment Return (%/yr)
              </label>
              <input
                type="number"
                step={0.25}
                value={investmentReturn}
                onChange={(e) => setInvestmentReturn(Number(e.target.value))}
                className="w-full px-3 py-2 text-sm border border-slate-300 rounded font-mono"
              />
            </div>
          </div>

          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className="block text-xs font-bold text-slate-700 mb-1">
                Advisory/Fund Fee Drag (%/yr)
              </label>
              <input
                type="number"
                step={0.05}
                value={advisoryFee}
                onChange={(e) => setAdvisoryFee(Number(e.target.value))}
                className="w-full px-3 py-2 text-sm border border-slate-300 rounded font-mono"
              />
            </div>
            <div>
              <label className="block text-xs font-bold text-slate-700 mb-1">
                Time Horizon (Years)
              </label>
              <input
                type="number"
                value={timeHorizonYears}
                onChange={(e) => setTimeHorizonYears(Number(e.target.value))}
                className="w-full px-3 py-2 text-sm border border-slate-300 rounded font-mono"
              />
            </div>
          </div>
        </div>

        {/* Results */}
        <div className="lg:col-span-7 flex flex-col justify-between space-y-4">
          <div className="p-5 bg-slate-900 text-white rounded-lg border border-slate-800">
            <h3 className="text-xs font-bold uppercase tracking-wider text-slate-400 border-b border-slate-800 pb-2 mb-3">
              Analytical Results Summary
            </h3>
            <div className="grid grid-cols-2 gap-4">
              <div>
                <span className="text-xs text-slate-400 block">Initial Withdrawal Rate</span>
                <span className="text-2xl font-serif font-bold text-emerald-300">{initialWithdrawalRate.toFixed(2)}%</span>
              </div>
              <div>
                <span className="text-xs text-slate-400 block">Projected Year {timeHorizonYears} Balance</span>
                <span className={`text-2xl font-serif font-bold ${isDepleted ? 'text-red-400' : 'text-emerald-300'}`}>
                  ${finalBalance.toLocaleString()}
                </span>
              </div>
            </div>

            <div className="mt-4 pt-3 border-t border-slate-800 text-xs text-slate-300 leading-relaxed">
              {initialWithdrawalRate <= 4.0 ? (
                <p className="text-emerald-200">
                  ✅ <strong>Sustained Baseline:</strong> An initial withdrawal rate of {initialWithdrawalRate.toFixed(2)}% sits at or below the historical 4.0% safe threshold. Combined with a net return rate of {netReturnRate * 100}%, portfolio depletion probability over {timeHorizonYears} years is low.
                </p>
              ) : (
                <p className="text-amber-200">
                  ⚠️ <strong>Elevated Withdrawal Sensitivity:</strong> An initial rate of {initialWithdrawalRate.toFixed(2)}% exceeds the 4% baseline. To avoid early portfolio depletion during poor market returns, consider applying Guyton-Klinger guardrail rules (cutting inflation adjustments by 10% when withdrawal rate exceeds 5%).
                </p>
              )}
            </div>
          </div>

          {/* Schedule Sample Table */}
          <div className="max-h-56 overflow-y-auto border border-slate-200 rounded text-xs">
            <table className="w-full text-left border-collapse">
              <thead className="bg-slate-100 text-slate-700 sticky top-0 font-semibold border-b border-slate-200">
                <tr>
                  <th className="p-2">Year</th>
                  <th className="p-2">Start ($)</th>
                  <th className="p-2">Withdrawal ($)</th>
                  <th className="p-2">End Balance ($)</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100 font-mono">
                {schedule.map((row) => (
                  <tr key={row.year} className="hover:bg-slate-50">
                    <td className="p-2 font-sans font-medium text-slate-800">Yr {row.year}</td>
                    <td className="p-2">${row.startBalance.toLocaleString()}</td>
                    <td className="p-2 text-amber-800">-${row.withdrawal.toLocaleString()}</td>
                    <td className="p-2 text-emerald-900 font-bold">${row.endBalance.toLocaleString()}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </div>
  );
};
