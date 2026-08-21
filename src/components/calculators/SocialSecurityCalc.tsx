import React, { useState } from 'react';

export const SocialSecurityCalc: React.FC = () => {
  const [fraBenefitMonthly, setFraBenefitMonthly] = useState<number>(3000);
  const [lifeExpectancyAge, setLifeExpectancyAge] = useState<number>(85);
  const [colaRate, setColaRate] = useState<number>(2.5);

  // Statutory rules for born 1960+ (FRA = 67)
  // Claim at 62: 70% of FRA benefit (30% reduction)
  // Claim at 67: 100% of FRA benefit
  // Claim at 70: 124% of FRA benefit (8% delayed credits/year)

  const benefitAge62Monthly = fraBenefitMonthly * 0.70;
  const benefitAge67Monthly = fraBenefitMonthly * 1.00;
  const benefitAge70Monthly = fraBenefitMonthly * 1.24;

  const calculateCumulative = (startAge: number, baseMonthly: number) => {
    let total = 0;
    let currentMonthly = baseMonthly;
    for (let age = startAge; age <= lifeExpectancyAge; age++) {
      total += currentMonthly * 12;
      currentMonthly = currentMonthly * (1 + colaRate / 100);
    }
    return Math.round(total);
  };

  const cumulative62 = calculateCumulative(62, benefitAge62Monthly);
  const cumulative67 = calculateCumulative(67, benefitAge67Monthly);
  const cumulative70 = calculateCumulative(70, benefitAge70Monthly);

  return (
    <div className="bg-white rounded-lg border border-slate-200 shadow-sm p-6 sm:p-8 my-6">
      <div className="border-b border-slate-200 pb-4 mb-6">
        <span className="text-xs font-bold uppercase tracking-wider px-2.5 py-1 rounded bg-emerald-100 text-emerald-900 border border-emerald-300">
          Analytical Engine • Model #3
        </span>
        <h2 className="font-serif text-2xl font-bold text-slate-900 mt-2">
          Social Security Claiming Age & Cumulative Benefit Optimizer
        </h2>
        <p className="text-xs text-slate-600 mt-1">
          Compare early claiming at 62 vs. Full Retirement Age (67) vs. Delayed Credits at 70 with compounding 2025 COLA adjustments.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        {/* Controls */}
        <div className="lg:col-span-5 space-y-4">
          <div>
            <label className="block text-xs font-bold text-slate-700 mb-1">
              Est. FRA Benefit at Age 67 ($/month)
            </label>
            <input
              type="number"
              step={100}
              value={fraBenefitMonthly}
              onChange={(e) => setFraBenefitMonthly(Number(e.target.value))}
              className="w-full px-3 py-2 text-sm border border-slate-300 rounded font-mono focus:ring-2 focus:ring-emerald-700"
            />
          </div>

          <div>
            <label className="block text-xs font-bold text-slate-700 mb-1">
              Planning Life Expectancy (Age)
            </label>
            <input
              type="number"
              min={68}
              max={100}
              value={lifeExpectancyAge}
              onChange={(e) => setLifeExpectancyAge(Number(e.target.value))}
              className="w-full px-3 py-2 text-sm border border-slate-300 rounded font-mono"
            />
          </div>

          <div>
            <label className="block text-xs font-bold text-slate-700 mb-1">
              Annual COLA Inflation Assumption (%/yr)
            </label>
            <input
              type="number"
              step={0.1}
              value={colaRate}
              onChange={(e) => setColaRate(Number(e.target.value))}
              className="w-full px-3 py-2 text-sm border border-slate-300 rounded font-mono"
            />
          </div>
        </div>

        {/* Matrix Comparison */}
        <div className="lg:col-span-7 flex flex-col justify-between space-y-4">
          <div className="p-5 bg-slate-900 text-white rounded-lg border border-slate-800 space-y-4">
            <h3 className="text-xs font-bold uppercase tracking-wider text-slate-400 border-b border-slate-800 pb-2">
              Claiming Age Decision Matrix
            </h3>

            <div className="grid grid-cols-3 gap-2 text-center text-xs">
              <div className="p-3 bg-slate-950 rounded border border-slate-800">
                <span className="text-slate-400 block mb-1">Claim at Age 62</span>
                <span className="text-sm font-mono font-bold text-amber-300 block">${Math.round(benefitAge62Monthly).toLocaleString()}/mo</span>
                <span className="text-[10px] text-slate-500 block mt-2">Lifetime Total:</span>
                <span className="text-xs font-mono font-bold text-white">${cumulative62.toLocaleString()}</span>
              </div>

              <div className="p-3 bg-slate-950 rounded border border-emerald-900/60">
                <span className="text-slate-400 block mb-1">Claim at FRA (67)</span>
                <span className="text-sm font-mono font-bold text-emerald-400 block">${Math.round(benefitAge67Monthly).toLocaleString()}/mo</span>
                <span className="text-[10px] text-slate-500 block mt-2">Lifetime Total:</span>
                <span className="text-xs font-mono font-bold text-white">${cumulative67.toLocaleString()}</span>
              </div>

              <div className="p-3 bg-slate-950 rounded border border-slate-800">
                <span className="text-slate-400 block mb-1">Claim at Age 70</span>
                <span className="text-sm font-mono font-bold text-emerald-300 block">${Math.round(benefitAge70Monthly).toLocaleString()}/mo</span>
                <span className="text-[10px] text-slate-500 block mt-2">Lifetime Total:</span>
                <span className="text-xs font-mono font-bold text-white">${cumulative70.toLocaleString()}</span>
              </div>
            </div>

            <div className="p-3 bg-slate-950 rounded border border-slate-800 text-xs text-slate-300 leading-relaxed">
              💡 <strong>Break-Even Insight:</strong> The break-even age between claiming at 62 versus waiting until age 70 is approximately <strong>80.5 years old</strong>. If life expectancy exceeds age 80, delaying claiming until age 70 yields higher cumulative lifetime cash flow and maximizes survivor protection.
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
