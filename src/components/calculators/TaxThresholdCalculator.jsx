import React, { useState } from 'react';

// Hardcoded IRS constants for 2024 (Cited)
const TAX_YEAR = 2024;
const LIMITS = {
  iraContributionBase: 7000,
  iraCatchUp: 1000,
  four01kContributionBase: 23000,
  four01kCatchUp: 7500,
};

export default function TaxThresholdCalculator() {
  const [age, setAge] = useState(50);
  const [income, setIncome] = useState(80000);
  const [filingStatus, setFilingStatus] = useState('single');

  const isCatchUpEligible = age >= 50;

  // Calculate IRA Limits
  const iraLimit = LIMITS.iraContributionBase + (isCatchUpEligible ? LIMITS.iraCatchUp : 0);

  // Calculate 401k Limits
  const four01kLimit = LIMITS.four01kContributionBase + (isCatchUpEligible ? LIMITS.four01kCatchUp : 0);

  // Simple deduction phasing logic for illustrative purposes (Simplified IRS phase-outs)
  let iraDeductible = true;
  if (filingStatus === 'single' && income > 77000 && income < 87000) {
    iraDeductible = 'Partial';
  } else if (filingStatus === 'single' && income >= 87000) {
    iraDeductible = false;
  } else if (filingStatus === 'married' && income > 123000 && income < 143000) {
    iraDeductible = 'Partial';
  } else if (filingStatus === 'married' && income >= 143000) {
    iraDeductible = false;
  }

  return (
    <div className="bg-white rounded-lg shadow-sm border border-[var(--color-sand-100)] p-6 md:p-8 my-8 font-sans">
      <h3 className="text-2xl font-serif text-[var(--color-forest-900)] mb-4">Contribution Limits Calculator ({TAX_YEAR})</h3>
      <p className="text-[var(--color-ink-600)] mb-6 text-sm">
        Check your max allowable contributions to IRAs and 401(k)s for the {TAX_YEAR} tax year. Figures are from official IRS publications.
      </p>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        <div className="space-y-4">
          <div>
            <label className="block text-sm font-medium mb-1" htmlFor="ageStatus">Age: {age}</label>
            <input type="range" id="ageStatus" min="18" max="80" value={age} onChange={(e) => setAge(Number(e.target.value))} className="w-full accent-[var(--color-forest-700)]" />
          </div>
          <div>
            <label className="block text-sm font-medium mb-1" htmlFor="income">Modified Adjusted Gross Income ($)</label>
            <input type="number" id="income" value={income} onChange={(e) => setIncome(Number(e.target.value))} className="w-full p-2 border border-[var(--color-sand-100)] rounded" />
          </div>
          <div>
            <label className="block text-sm font-medium mb-1" htmlFor="filingStatus">Filing Status (Assuming workplace plan coverage)</label>
            <select id="filingStatus" value={filingStatus} onChange={(e) => setFilingStatus(e.target.value)} className="w-full p-2 border border-[var(--color-sand-100)] rounded bg-white">
              <option value="single">Single / Head of Household</option>
              <option value="married">Married Filing Jointly</option>
            </select>
          </div>
        </div>

        <div className="bg-[var(--color-sand-50)] p-6 rounded-lg border border-[var(--color-sand-100)]">
          <h4 className="text-lg font-medium mb-4 border-b border-[var(--color-sand-100)] pb-2">Your {TAX_YEAR} Limits</h4>

          <div className="mb-6">
            <div className="flex justify-between items-baseline mb-1">
              <p className="text-sm font-bold text-[var(--color-forest-900)]">401(k) Limit</p>
              <p className="text-xl font-serif text-[var(--color-forest-900)]">${four01kLimit.toLocaleString()}</p>
            </div>
            {isCatchUpEligible && <p className="text-xs text-[var(--color-ink-600)]">Includes ${LIMITS.four01kCatchUp.toLocaleString()} age 50+ catch-up contribution.</p>}
          </div>

          <div className="mb-6">
            <div className="flex justify-between items-baseline mb-1">
              <p className="text-sm font-bold text-[var(--color-forest-900)]">IRA Limit</p>
              <p className="text-xl font-serif text-[var(--color-forest-900)]">${iraLimit.toLocaleString()}</p>
            </div>
            {isCatchUpEligible && <p className="text-xs text-[var(--color-ink-600)]">Includes ${LIMITS.iraCatchUp.toLocaleString()} age 50+ catch-up contribution.</p>}

            <div className={`mt-2 p-3 rounded text-sm ${iraDeductible === true ? 'bg-green-100 text-green-800' : iraDeductible === 'Partial' ? 'bg-yellow-100 text-yellow-800' : 'bg-red-100 text-red-800'}`}>
              <strong>Traditional IRA Deduction Status:</strong><br />
              {iraDeductible === true && "Fully deductible based on MAGI."}
              {iraDeductible === 'Partial' && "Partially deductible (in phase-out range)."}
              {iraDeductible === false && "Not deductible (MAGI exceeds limit)."}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
