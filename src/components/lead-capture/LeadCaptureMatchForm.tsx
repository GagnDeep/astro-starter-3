import React, { useState } from 'react';

export interface LeadCaptureMatchFormProps {
  variant?: 'card' | 'embedded' | 'banner';
  title?: string;
  subtitle?: string;
}

export const LeadCaptureMatchForm: React.FC<LeadCaptureMatchFormProps> = ({
  variant = 'card',
  title = "Find an SEC-Registered Fiduciary Advisor",
  subtitle = "Matched based on your target retirement year, net worth bracket, and primary planning objective. Zero sales pitches."
}) => {
  const [step, setStep] = useState<number>(1);
  const [zipCode, setZipCode] = useState<string>('');
  const [netWorth, setNetWorth] = useState<string>('$500k – $1M');
  const [targetYear, setTargetYear] = useState<string>('Within 3 Years');
  const [primaryGoal, setPrimaryGoal] = useState<string>('Tax Minimization & Roth Conversions');
  const [email, setEmail] = useState<string>('');
  const [fullName, setFullName] = useState<string>('');
  const [submitted, setSubmitted] = useState<boolean>(false);
  const [error, setError] = useState<string>('');

  const handleNext = (e: React.FormEvent) => {
    e.preventDefault();
    if (step === 1) {
      if (!zipCode || zipCode.trim().length < 5) {
        setError('Please enter a valid 5-digit US ZIP code.');
        return;
      }
      setError('');
      setStep(2);
    } else if (step === 2) {
      if (!email || !email.includes('@')) {
        setError('Please enter a valid email address.');
        return;
      }
      if (!fullName || fullName.trim().length < 2) {
        setError('Please enter your full name.');
        return;
      }
      setError('');
      setSubmitted(true);
    }
  };

  if (submitted) {
    return (
      <div className="bg-emerald-900 text-white p-6 sm:p-8 rounded-lg border border-emerald-700 shadow-md">
        <div className="flex items-center gap-3 mb-4">
          <div className="w-10 h-10 rounded-full bg-emerald-800 border border-emerald-500 flex items-center justify-center text-emerald-200">
            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M5 13l4 4L19 7"/>
            </svg>
          </div>
          <div>
            <h3 className="font-serif text-xl font-bold text-white">Assessment Transmitted</h3>
            <p className="text-xs text-emerald-200">Match ID: IR-2025-{(Math.floor(Math.random() * 89999) + 10000)}</p>
          </div>
        </div>
        <p className="text-sm text-slate-100 mb-4 leading-relaxed">
          Thank you, <strong className="text-white">{fullName}</strong>. We have processed your profile for <strong className="text-white">{zipCode}</strong> focusing on <strong className="text-white">{primaryGoal}</strong>.
        </p>
        <div className="p-4 bg-emerald-950/80 rounded border border-emerald-800 text-xs text-emerald-300 space-y-1.5">
          <p className="font-semibold text-emerald-100">What happens next?</p>
          <p>1. Up to 2 fee-only, SEC-registered RIA fiduciaries in your region will review your criteria.</p>
          <p>2. You will receive an email intro with Form ADV Part 2A disclosure files attached.</p>
          <p>3. Zero high-pressure calls, zero data reselling, zero commission sales.</p>
        </div>
        <button
          onClick={() => { setSubmitted(false); setStep(1); }}
          className="mt-6 text-xs text-emerald-300 hover:text-white underline"
        >
          Submit another inquiry or re-enter parameters
        </button>
      </div>
    );
  }

  const containerClasses = variant === 'banner'
    ? 'bg-slate-900 text-white p-6 sm:p-8 rounded-lg border border-slate-800'
    : 'bg-white text-slate-900 p-6 sm:p-8 rounded-lg border border-slate-200 shadow-sm';

  return (
    <div className={containerClasses}>
      <div className="mb-6">
        <div className="flex items-center gap-2 mb-2">
          <span className="text-xs uppercase tracking-widest font-bold px-2 py-0.5 rounded bg-emerald-100 text-emerald-900 border border-emerald-300">
            Fiduciary Match System
          </span>
          <span className="text-xs text-slate-500 font-medium">Step {step} of 2</span>
        </div>
        <h3 className={`font-serif text-xl sm:text-2xl font-bold ${variant === 'banner' ? 'text-white' : 'text-slate-900'}`}>
          {title}
        </h3>
        <p className={`text-xs sm:text-sm mt-1.5 leading-relaxed ${variant === 'banner' ? 'text-slate-300' : 'text-slate-600'}`}>
          {subtitle}
        </p>
      </div>

      {error && (
        <div className="mb-4 p-3 bg-red-50 text-red-800 text-xs rounded border border-red-200 flex items-center gap-2">
          <svg className="w-4 h-4 text-red-600 flex-shrink-0" fill="currentColor" viewBox="0 0 20 20">
            <path fillRule="evenodd" d="M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-7 4a1 1 0 11-2 0 1 1 0 012 0zm-1-9a1 1 0 00-1 1v4a1 1 0 102 0V6a1 1 0 00-1-1z" clipRule="evenodd" />
          </svg>
          <span>{error}</span>
        </div>
      )}

      <form onSubmit={handleNext} className="space-y-4">
        {step === 1 && (
          <>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className={`block text-xs font-semibold mb-1.5 ${variant === 'banner' ? 'text-slate-200' : 'text-slate-700'}`}>
                  Your ZIP Code
                </label>
                <input
                  type="text"
                  maxLength={5}
                  value={zipCode}
                  onChange={(e) => setZipCode(e.target.value.replace(/\D/g, ''))}
                  placeholder="e.g. 80202"
                  className="w-full px-3 py-2 text-sm border border-slate-300 rounded focus:ring-2 focus:ring-emerald-600 focus:border-emerald-600 text-slate-900 bg-white"
                />
              </div>

              <div>
                <label className={`block text-xs font-semibold mb-1.5 ${variant === 'banner' ? 'text-slate-200' : 'text-slate-700'}`}>
                  Estimated Investable Assets
                </label>
                <select
                  value={netWorth}
                  onChange={(e) => setNetWorth(e.target.value)}
                  className="w-full px-3 py-2 text-sm border border-slate-300 rounded focus:ring-2 focus:ring-emerald-600 focus:border-emerald-600 text-slate-900 bg-white"
                >
                  <option value="$250k – $500k">$250,000 – $500,000</option>
                  <option value="$500k – $1M">$500,000 – $1,000,000</option>
                  <option value="$1M – $2.5M">$1,000,000 – $2,500,000</option>
                  <option value="$2.5M – $5M">$2,500,000 – $5,000,000</option>
                  <option value="$5M+">$5,000,000+</option>
                </select>
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className={`block text-xs font-semibold mb-1.5 ${variant === 'banner' ? 'text-slate-200' : 'text-slate-700'}`}>
                  Target Retirement Horizon
                </label>
                <select
                  value={targetYear}
                  onChange={(e) => setTargetYear(e.target.value)}
                  className="w-full px-3 py-2 text-sm border border-slate-300 rounded focus:ring-2 focus:ring-emerald-600 focus:border-emerald-600 text-slate-900 bg-white"
                >
                  <option value="Already Retired">Already Retired</option>
                  <option value="Within 1 Year">Within 1 Year</option>
                  <option value="Within 3 Years">Within 3 Years</option>
                  <option value="5+ Years Away">5+ Years Away</option>
                </select>
              </div>

              <div>
                <label className={`block text-xs font-semibold mb-1.5 ${variant === 'banner' ? 'text-slate-200' : 'text-slate-700'}`}>
                  Primary Planning Focus
                </label>
                <select
                  value={primaryGoal}
                  onChange={(e) => setPrimaryGoal(e.target.value)}
                  className="w-full px-3 py-2 text-sm border border-slate-300 rounded focus:ring-2 focus:ring-emerald-600 focus:border-emerald-600 text-slate-900 bg-white"
                >
                  <option value="Tax Minimization & Roth Conversions">Tax Minimization & Roth Conversions</option>
                  <option value="Safe Income Drawdown Strategy">Safe Income Drawdown Strategy</option>
                  <option value="Social Security & Medicare Optimization">Social Security & Medicare Optimization</option>
                  <option value="Comprehensive Wealth Management">Comprehensive Wealth Management</option>
                </select>
              </div>
            </div>

            <button
              type="submit"
              className="w-full mt-2 bg-emerald-800 hover:bg-emerald-700 text-white font-medium text-sm py-2.5 px-4 rounded border border-emerald-600 transition-colors flex items-center justify-center gap-2 shadow-sm"
            >
              <span>Continue to Secure Advisor Match</span>
              <svg className="w-4 h-4 text-emerald-200" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M14 5l7 7m0 0l-7 7m7-7H3"/>
              </svg>
            </button>
          </>
        )}

        {step === 2 && (
          <>
            <div className="p-3 bg-emerald-50 rounded border border-emerald-200 text-xs text-emerald-900 mb-2">
              <strong>Match Parameters Set:</strong> {netWorth} • {zipCode} • Goal: {primaryGoal}
            </div>

            <div>
              <label className={`block text-xs font-semibold mb-1.5 ${variant === 'banner' ? 'text-slate-200' : 'text-slate-700'}`}>
                Full Name
              </label>
              <input
                type="text"
                value={fullName}
                onChange={(e) => setFullName(e.target.value)}
                placeholder="e.g. Arthur Pendelton"
                className="w-full px-3 py-2 text-sm border border-slate-300 rounded focus:ring-2 focus:ring-emerald-600 text-slate-900 bg-white"
              />
            </div>

            <div>
              <label className={`block text-xs font-semibold mb-1.5 ${variant === 'banner' ? 'text-slate-200' : 'text-slate-700'}`}>
                Email Address (For Form ADV & Matches)
              </label>
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="e.g. arthur@example.com"
                className="w-full px-3 py-2 text-sm border border-slate-300 rounded focus:ring-2 focus:ring-emerald-600 text-slate-900 bg-white"
              />
            </div>

            <div className="flex gap-2 pt-2">
              <button
                type="button"
                onClick={() => setStep(1)}
                className="px-4 py-2 border border-slate-300 text-slate-700 text-xs rounded hover:bg-slate-100"
              >
                Back
              </button>
              <button
                type="submit"
                className="flex-1 bg-emerald-800 hover:bg-emerald-700 text-white font-medium text-sm py-2.5 px-4 rounded border border-emerald-600 transition-colors shadow-sm"
              >
                Request Fiduciary Match & Disclosures
              </button>
            </div>
          </>
        )}
      </form>

      <p className="text-[11px] text-slate-400 mt-4 text-center">
        🔒 Encrypted 256-bit submission • We never sell your personal contact info or allow spam robocalls.
      </p>
    </div>
  );
};
