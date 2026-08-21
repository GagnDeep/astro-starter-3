import React, { useState } from 'react';

export default function ScopeBuilder() {
  const [appName, setAppName] = useState('My Fitness App');
  const [appType, setAppType] = useState('Endurance / GPS Tracking');
  const [paywallType, setPaywallType] = useState('RevenueCat Dynamic');

  return (
    <div className="bg-[#0F172A] border border-emerald-500/30 rounded-lg p-6 sm:p-8 space-y-6">
      <div className="border-b border-slate-800 pb-4">
        <span className="font-mono text-xs text-emerald-400 uppercase tracking-widest block mb-1">RFP_GENERATOR_V1</span>
        <h3 className="text-xl font-bold font-display text-white">Technical Scope & RFP Specification Builder</h3>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 font-mono text-xs text-slate-300">
        <div>
          <label className="block text-slate-400 mb-2 uppercase">App / Product Name</label>
          <input
            type="text"
            value={appName}
            onChange={(e) => setAppName(e.target.value)}
            className="w-full bg-slate-900 border border-slate-800 rounded p-2.5 text-white"
          />
        </div>

        <div>
          <label className="block text-slate-400 mb-2 uppercase">Fitness Category</label>
          <select
            value={appType}
            onChange={(e) => setAppType(e.target.value)}
            className="w-full bg-slate-900 border border-slate-800 rounded p-2.5 text-white"
          >
            <option>Endurance / GPS Running & Cycling</option>
            <option>Strength & Resistance Training (Set / Rep Logs)</option>
            <option>Connected Hardware Companion App</option>
            <option>Biometric / HRV / Recovery Telemetry Platform</option>
          </select>
        </div>
      </div>

      {/* Generated RFP Box */}
      <div className="p-4 bg-slate-950 rounded border border-slate-800 font-mono text-xs text-slate-300 space-y-2">
        <div className="text-emerald-400 font-bold uppercase mb-2">Generated Scope Summary:</div>
        <div><strong className="text-white">PROJECT:</strong> {appName}</div>
        <div><strong className="text-white">CATEGORY:</strong> {appType}</div>
        <div><strong className="text-white">PLATFORM SYNC:</strong> Apple HealthKit & Android Health Connect Required</div>
        <div><strong className="text-white">PAYWALL ARCHITECTURE:</strong> {paywallType} Engine</div>
      </div>

      <div>
        <a
          href={`/contact?scope=${encodeURIComponent(appName)}&category=${encodeURIComponent(appType)}`}
          className="inline-block text-xs font-mono font-bold text-[#080C14] bg-emerald-400 hover:bg-emerald-300 px-6 py-3 rounded uppercase transition-colors"
        >
          Submit RFP Spec To Engineering Team &rarr;
        </a>
      </div>
    </div>
  );
}
