import React, { useState } from 'react';

export const InteractiveReadinessPlanner: React.FC = () => {
  const [currentAge, setCurrentAge] = useState<number>(62);
  const [retirementAge, setRetirementAge] = useState<number>(65);
  const [nestEgg, setNestEgg] = useState<number>(1200000);
  const [annualExpenses, setAnnualExpenses] = useState<number>(75000);
  const [ssMonthly, setSsMonthly] = useState<number>(2800);
  const [pensionMonthly, setPensionMonthly] = useState<number>(500);

  // Calculations
  const ssAnnual = ssMonthly * 12;
  const pensionAnnual = pensionMonthly * 12;
  const guaranteedIncomeAnnual = ssAnnual + pensionAnnual;
  const netGapAnnual = Math.max(0, annualExpenses - guaranteedIncomeAnnual);

  // Required Withdrawal Rate from portfolio
  const initialWithdrawalRate = nestEgg > 0 ? (netGapAnnual / nestEgg) * 100 : 0;

  // Sustainability Check Status
  let statusColor = "bg-emerald-900 border-emerald-700 text-emerald-100";
  let statusBadge = "High Portfolio Sustainability";
  let statusExplanation = "Your initial withdrawal rate is under 4.0%. Historically, this has a high probability of surviving 30+ years with dynamic inflation adjustments.";

  if (initialWithdrawalRate > 5.5) {
    statusColor = "bg-red-950 border-red-800 text-red-100";
    statusBadge = "Elevated Depletion Risk";
    statusExplanation = "Withdrawal rate exceeds 5.5%. Under historical bear markets, this carries high sequence-of-returns risk unless combined with dynamic guardrails or supplemental income.";
  } else if (initialWithdrawalRate > 4.0) {
    statusColor = "bg-amber-950 border-amber-800 text-amber-100";
    statusBadge = "Moderate Sensitivity";
    statusExplanation = "Withdrawal rate is between 4.1% and 5.5%. Sustainable if paired with dynamic spending adjustments during down market years or Roth conversions.";
  }

  return (
    <div className="bg-slate-900 text-white rounded-xl border border-slate-800 shadow-xl overflow-hidden my-8">

      {/* Top Planner Header */}
      <div className="p-6 bg-slate-950 border-b border-slate-800 flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <div className="flex items-center gap-2 mb-1">
            <span className="w-2.5 h-2.5 rounded-full bg-emerald-400"></span>
            <span className="text-xs uppercase tracking-widest text-emerald-400 font-bold">
              Interactive Centerpiece Planner
            </span>
          </div>
          <h2 className="font-serif text-xl sm:text-2xl font-bold text-white">
            Retirement Cash-Flow & Readiness Assessor
          </h2>
          <p className="text-xs text-slate-400 mt-1">
            Model guaranteed income streams, portfolio withdrawal rates, and net expense gaps in real time.
          </p>
        </div>
        <div className="text-right flex-shrink-0">
          <span className="text-xs text-slate-400 block">Tax Year Rules</span>
          <span className="text-xs font-mono px-2 py-1 rounded bg-slate-800 text-emerald-300 border border-slate-700">
            2025 IRS Notice 2024-80
          </span>
        </div>
      </div>

      <div className="p-6 lg:p-8 grid grid-cols-1 lg:grid-cols-12 gap-8">

        {/* Controls Column */}
        <div className="lg:col-span-7 space-y-5">

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-semibold text-slate-300 mb-1">
                Current Age: <span className="text-emerald-300 font-mono text-sm">{currentAge}</span>
              </label>
              <input
                type="range"
                min={45}
                max={75}
                value={currentAge}
                onChange={(e) => setCurrentAge(Number(e.target.value))}
                className="w-full accent-emerald-500 cursor-pointer"
              />
            </div>

            <div>
              <label className="block text-xs font-semibold text-slate-300 mb-1">
                Target Retirement Age: <span className="text-emerald-300 font-mono text-sm">{retirementAge}</span>
              </label>
              <input
                type="range"
                min={50}
                max={75}
                value={retirementAge}
                onChange={(e) => setRetirementAge(Number(e.target.value))}
                className="w-full accent-emerald-500 cursor-pointer"
              />
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-2">
            <div>
              <label className="block text-xs font-semibold text-slate-300 mb-1">
                Total Investable Nest Egg ($)
              </label>
              <input
                type="number"
                step={25000}
                value={nestEgg}
                onChange={(e) => setNestEgg(Number(e.target.value))}
                className="w-full px-3 py-2 text-sm bg-slate-950 border border-slate-700 rounded text-white font-mono focus:border-emerald-500 focus:outline-none"
              />
            </div>

            <div>
              <label className="block text-xs font-semibold text-slate-300 mb-1">
                Target Annual Retirement Budget ($)
              </label>
              <input
                type="number"
                step={2500}
                value={annualExpenses}
                onChange={(e) => setAnnualExpenses(Number(e.target.value))}
                className="w-full px-3 py-2 text-sm bg-slate-950 border border-slate-700 rounded text-white font-mono focus:border-emerald-500 focus:outline-none"
              />
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-2">
            <div>
              <label className="block text-xs font-semibold text-slate-300 mb-1">
                Est. Social Security ($/month)
              </label>
              <input
                type="number"
                step={100}
                value={ssMonthly}
                onChange={(e) => setSsMonthly(Number(e.target.value))}
                className="w-full px-3 py-2 text-sm bg-slate-950 border border-slate-700 rounded text-white font-mono focus:border-emerald-500 focus:outline-none"
              />
            </div>

            <div>
              <label className="block text-xs font-semibold text-slate-300 mb-1">
                Pension / Other Guaranteed ($/month)
              </label>
              <input
                type="number"
                step={100}
                value={pensionMonthly}
                onChange={(e) => setPensionMonthly(Number(e.target.value))}
                className="w-full px-3 py-2 text-sm bg-slate-950 border border-slate-700 rounded text-white font-mono focus:border-emerald-500 focus:outline-none"
              />
            </div>
          </div>

        </div>

        {/* Output Dashboard Column */}
        <div className="lg:col-span-5 flex flex-col justify-between space-y-4">

          <div className="p-5 bg-slate-950 rounded-lg border border-slate-800 space-y-4">
            <h3 className="text-xs uppercase tracking-widest text-slate-400 font-bold border-b border-slate-800 pb-2">
              Annual Cash-Flow Breakdown
            </h3>

            <div className="space-y-2 text-xs">
              <div className="flex justify-between items-center text-slate-300">
                <span>Total Annual Expenses Goal:</span>
                <span className="font-mono text-sm text-white">${annualExpenses.toLocaleString()}</span>
              </div>
              <div className="flex justify-between items-center text-emerald-400">
                <span>(-) Guaranteed Income (SS + Pension):</span>
                <span className="font-mono text-sm">-${guaranteedIncomeAnnual.toLocaleString()}</span>
              </div>
              <div className="flex justify-between items-center text-slate-100 font-bold pt-2 border-t border-slate-800">
                <span>(=) Net Portfolio Withdrawal Gap:</span>
                <span className="font-mono text-base text-amber-300">${netGapAnnual.toLocaleString()}/yr</span>
              </div>
            </div>

            <div className="pt-3 border-t border-slate-800 flex justify-between items-center">
              <div>
                <span className="text-xs text-slate-400 block">Initial Portfolio Withdrawal Rate</span>
                <span className="text-2xl font-serif font-bold text-emerald-300">
                  {initialWithdrawalRate.toFixed(2)}%
                </span>
              </div>
              <div className="text-right">
                <span className="text-xs text-slate-400 block">Nest Egg Base</span>
                <span className="text-sm font-mono text-slate-200">${nestEgg.toLocaleString()}</span>
              </div>
            </div>
          </div>

          {/* Status Indicator Card */}
          <div className={`p-4 rounded-lg border ${statusColor}`}>
            <span className="text-xs font-bold uppercase tracking-wider block mb-1">
              {statusBadge}
            </span>
            <p className="text-xs leading-relaxed opacity-90">
              {statusExplanation}
            </p>
          </div>

          <a
            href="/calculators/retirement-income-withdrawal"
            className="block text-center py-2.5 px-4 rounded bg-emerald-800 hover:bg-emerald-700 text-white font-medium text-xs tracking-wide uppercase border border-emerald-600 transition-colors shadow-sm"
          >
            Open Full Safe Withdrawal & Guardrails Calculator →
          </a>

        </div>

      </div>

    </div>
  );
};
