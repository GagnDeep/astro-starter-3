import React, { useState } from 'react';

export default function ShortfallCalculator() {
  const [currentAge, setCurrentAge] = useState(40);
  const [retirementAge, setRetirementAge] = useState(65);
  const [currentSavings, setCurrentSavings] = useState(50000);
  const [monthlyContribution, setMonthlyContribution] = useState(500);
  const [targetIncome, setTargetIncome] = useState(60000);

  // Constants & Assumptions (Cited)
  const assumedReturnRate = 0.06; // 6% assumed real return (after inflation)
  const withdrawalRate = 0.04; // 4% rule of thumb withdrawal

  const yearsToGrow = Math.max(0, retirementAge - currentAge);

  // Future Value of current savings + Future Value of series (monthly contributions)
  const monthlyRate = assumedReturnRate / 12;
  const months = yearsToGrow * 12;

  const futureSavings = currentSavings * Math.pow(1 + monthlyRate, months);
  const futureContributions = monthlyContribution * ((Math.pow(1 + monthlyRate, months) - 1) / monthlyRate);

  const totalProjected = futureSavings + futureContributions;
  const projectedIncome = totalProjected * withdrawalRate;

  const targetPot = targetIncome / withdrawalRate;
  const shortfallPot = targetPot - totalProjected;
  const shortfallIncome = targetIncome - projectedIncome;

  const isShortfall = shortfallPot > 0;

  return (
    <div className="bg-white rounded-lg shadow-sm border border-[var(--color-sand-100)] p-6 md:p-8 my-8 font-sans">
      <h3 className="text-2xl font-serif text-[var(--color-forest-900)] mb-4">Retirement Shortfall Calculator</h3>
      <p className="text-[var(--color-ink-600)] mb-6 text-sm">
        Assumes a 6% average real return (after inflation) and a 4% safe withdrawal rate in retirement. Figures are illustrative and not financial advice.
      </p>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        <div className="space-y-4">
          <div>
            <label className="block text-sm font-medium mb-1" htmlFor="currentAge">Current Age: {currentAge}</label>
            <input type="range" id="currentAge" min="20" max="70" value={currentAge} onChange={(e) => setCurrentAge(Number(e.target.value))} className="w-full accent-[var(--color-forest-700)]" />
          </div>
          <div>
            <label className="block text-sm font-medium mb-1" htmlFor="retirementAge">Target Retirement Age: {retirementAge}</label>
            <input type="range" id="retirementAge" min="50" max="80" value={retirementAge} onChange={(e) => setRetirementAge(Number(e.target.value))} className="w-full accent-[var(--color-forest-700)]" />
          </div>
          <div>
            <label className="block text-sm font-medium mb-1" htmlFor="currentSavings">Current Savings ($)</label>
            <input type="number" id="currentSavings" value={currentSavings} onChange={(e) => setCurrentSavings(Number(e.target.value))} className="w-full p-2 border border-[var(--color-sand-100)] rounded" />
          </div>
          <div>
            <label className="block text-sm font-medium mb-1" htmlFor="monthlyContribution">Monthly Contribution ($)</label>
            <input type="number" id="monthlyContribution" value={monthlyContribution} onChange={(e) => setMonthlyContribution(Number(e.target.value))} className="w-full p-2 border border-[var(--color-sand-100)] rounded" />
          </div>
          <div>
            <label className="block text-sm font-medium mb-1" htmlFor="targetIncome">Target Annual Retirement Income ($)</label>
            <input type="number" id="targetIncome" value={targetIncome} onChange={(e) => setTargetIncome(Number(e.target.value))} className="w-full p-2 border border-[var(--color-sand-100)] rounded" />
          </div>
        </div>

        <div className="bg-[var(--color-sand-50)] p-6 rounded-lg border border-[var(--color-sand-100)] flex flex-col justify-center">
          <h4 className="text-lg font-medium mb-4 border-b border-[var(--color-sand-100)] pb-2">Your Projection</h4>

          <div className="mb-4">
            <p className="text-sm text-[var(--color-ink-600)]">Projected Total Savings</p>
            <p className="text-3xl font-serif text-[var(--color-forest-900)]">${Math.round(totalProjected).toLocaleString()}</p>
          </div>

          <div className="mb-4">
            <p className="text-sm text-[var(--color-ink-600)]">Estimated Annual Income (4% Rule)</p>
            <p className="text-2xl font-serif text-[var(--color-forest-900)]">${Math.round(projectedIncome).toLocaleString()}</p>
          </div>

          <div className={`mt-4 pt-4 border-t border-[var(--color-sand-100)] ${isShortfall ? 'text-[var(--color-terra-600)]' : 'text-green-700'}`}>
            <p className="text-sm font-medium mb-1">
              {isShortfall ? 'Estimated Income Shortfall' : 'Estimated Income Surplus'}
            </p>
            <p className="text-xl font-bold">
              ${Math.abs(Math.round(shortfallIncome)).toLocaleString()} / year
            </p>
            {isShortfall && (
              <p className="text-xs mt-2 text-[var(--color-ink-600)]">
                You may need to save an additional ${(shortfallPot / months).toFixed(0)} per month to close this gap by age {retirementAge}.
              </p>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
