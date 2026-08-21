import React, { useState } from 'react';

export default function DrawdownCalculator() {
  const [potSize, setPotSize] = useState(500000);
  const [withdrawalRate, setWithdrawalRate] = useState(4); // percentage
  const [inflationRate, setInflationRate] = useState(2.5); // percentage

  const annualWithdrawal = potSize * (withdrawalRate / 100);
  const monthlyWithdrawal = annualWithdrawal / 12;

  // Simple static projection for 30 years without compound growth (worst-case baseline)
  // or simple inflation adjustment calculation for text explanation
  const adjustedYear10 = annualWithdrawal * Math.pow(1 + (inflationRate / 100), 10);
  const potRequiredForYear10 = adjustedYear10 / (withdrawalRate / 100);

  return (
    <div className="bg-white rounded-lg shadow-sm border border-[var(--color-sand-100)] p-6 md:p-8 my-8 font-sans">
      <h3 className="text-2xl font-serif text-[var(--color-forest-900)] mb-4">Pension Drawdown & 4% Rule</h3>
      <p className="text-[var(--color-ink-600)] mb-6 text-sm">
        See how much income your pot could generate using the standard "Safe Withdrawal Rate" (SWR) framework.
      </p>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        <div className="space-y-4">
          <div>
            <label className="block text-sm font-medium mb-1" htmlFor="potSize">Retirement Pot ($)</label>
            <input type="number" id="potSize" value={potSize} onChange={(e) => setPotSize(Number(e.target.value))} className="w-full p-2 border border-[var(--color-sand-100)] rounded" />
          </div>
          <div>
            <label className="block text-sm font-medium mb-1" htmlFor="withdrawalRate">Withdrawal Rate (%): {withdrawalRate}%</label>
            <input type="range" id="withdrawalRate" min="2" max="8" step="0.5" value={withdrawalRate} onChange={(e) => setWithdrawalRate(Number(e.target.value))} className="w-full accent-[var(--color-forest-700)]" />
          </div>
          <div>
            <label className="block text-sm font-medium mb-1" htmlFor="inflationRate">Expected Average Inflation (%): {inflationRate}%</label>
            <input type="range" id="inflationRate" min="1" max="6" step="0.1" value={inflationRate} onChange={(e) => setInflationRate(Number(e.target.value))} className="w-full accent-[var(--color-forest-700)]" />
          </div>
        </div>

        <div className="bg-[var(--color-sand-50)] p-6 rounded-lg border border-[var(--color-sand-100)] flex flex-col justify-center">
          <h4 className="text-lg font-medium mb-4 border-b border-[var(--color-sand-100)] pb-2">Initial Income</h4>

          <div className="mb-4">
            <p className="text-sm text-[var(--color-ink-600)]">Year 1 Annual Income</p>
            <p className="text-3xl font-serif text-[var(--color-forest-900)]">${Math.round(annualWithdrawal).toLocaleString()}</p>
          </div>

          <div className="mb-4">
            <p className="text-sm text-[var(--color-ink-600)]">Monthly Equivalent</p>
            <p className="text-xl font-serif text-[var(--color-forest-900)]">${Math.round(monthlyWithdrawal).toLocaleString()}</p>
          </div>

          <div className="mt-4 pt-4 border-t border-[var(--color-sand-100)]">
            <p className="text-sm font-medium mb-2 text-[var(--color-ink-900)]">The Impact of Inflation</p>
            <p className="text-xs text-[var(--color-ink-600)] leading-relaxed">
              If inflation averages <strong>{inflationRate}%</strong>, by Year 10 you will need to withdraw <strong>${Math.round(adjustedYear10).toLocaleString()}</strong> to maintain the same purchasing power as today's ${Math.round(annualWithdrawal).toLocaleString()}.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
