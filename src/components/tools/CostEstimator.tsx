import React, { useState } from 'react';

export default function CostEstimator() {
  const [platforms, setPlatforms] = useState<'ios' | 'android' | 'both'>('both');
  const [bleDevices, setBleDevices] = useState<number>(2);
  const [offlineSync, setOfflineSync] = useState<boolean>(true);
  const [paywalls, setPaywalls] = useState<boolean>(true);
  const [motionAi, setMotionAi] = useState<boolean>(false);
  const [compliance, setCompliance] = useState<boolean>(true);

  let base = platforms === 'both' ? 75000 : 45000;
  let bleCost = bleDevices * 12000;
  let syncCost = offlineSync ? 18000 : 0;
  let paywallCost = paywalls ? 10000 : 0;
  let aiCost = motionAi ? 25000 : 0;
  let compCost = compliance ? 15000 : 0;

  const totalCost = base + bleCost + syncCost + paywallCost + aiCost + compCost;
  const weeks = Math.round(totalCost / 12500);

  return (
    <div className="bg-[#0F172A] border border-cyan-500/30 rounded-lg p-6 sm:p-8 space-y-6">
      <div className="border-b border-slate-800 pb-4">
        <span className="font-mono text-xs text-cyan-400 uppercase tracking-widest block mb-1">INTERACTIVE_CALCULATOR_V1</span>
        <h3 className="text-xl font-bold font-display text-white">Fitness App Build Cost & Timeline Estimator</h3>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 font-mono text-xs text-slate-300">

        {/* Target Platforms */}
        <div>
          <label className="block text-slate-400 mb-2 uppercase">1. Target Platforms</label>
          <div className="grid grid-cols-3 gap-2">
            {(['ios', 'android', 'both'] as const).map((p) => (
              <button
                key={p}
                type="button"
                onClick={() => setPlatforms(p)}
                className={`py-2 px-3 rounded border font-semibold uppercase text-center transition-all ${
                  platforms === p
                    ? 'bg-cyan-500/20 border-cyan-400 text-cyan-300'
                    : 'bg-slate-900 border-slate-800 text-slate-400 hover:border-slate-700'
                }`}
              >
                {p}
              </button>
            ))}
          </div>
        </div>

        {/* BLE Peripheral Count */}
        <div>
          <label className="block text-slate-400 mb-2 uppercase">2. Connected Hardware / Wearable SDKs</label>
          <select
            value={bleDevices}
            onChange={(e) => setBleDevices(Number(e.target.value))}
            className="w-full bg-slate-900 border border-slate-800 rounded p-2.5 text-white"
          >
            <option value={0}>0 (Standard Apple Health / Google Connect only)</option>
            <option value={1}>1 Device (e.g. Polar HR Monitor)</option>
            <option value={2}>2 Devices (e.g. Heart Rate + Power Meter)</option>
            <option value={3}>3+ Custom BLE GATT Peripherals</option>
          </select>
        </div>

        {/* Sync & Features */}
        <div className="space-y-3 md:col-span-2">
          <label className="block text-slate-400 uppercase">3. Architecture & Security Modules</label>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
            <label className="flex items-center gap-2.5 p-3 rounded bg-slate-900 border border-slate-800 cursor-pointer hover:border-slate-700">
              <input
                type="checkbox"
                checked={offlineSync}
                onChange={(e) => setOfflineSync(e.target.checked)}
                className="accent-cyan-400"
              />
              <span>Offline CRDT SQLite Sync</span>
            </label>

            <label className="flex items-center gap-2.5 p-3 rounded bg-slate-900 border border-slate-800 cursor-pointer hover:border-slate-700">
              <input
                type="checkbox"
                checked={paywalls}
                onChange={(e) => setPaywalls(e.target.checked)}
                className="accent-cyan-400"
              />
              <span>StoreKit 2 / RevenueCat Paywalls</span>
            </label>

            <label className="flex items-center gap-2.5 p-3 rounded bg-slate-900 border border-slate-800 cursor-pointer hover:border-slate-700">
              <input
                type="checkbox"
                checked={motionAi}
                onChange={(e) => setMotionAi(e.target.checked)}
                className="accent-cyan-400"
              />
              <span>On-Device CoreML Motion AI</span>
            </label>

            <label className="flex items-center gap-2.5 p-3 rounded bg-slate-900 border border-slate-800 cursor-pointer hover:border-slate-700">
              <input
                type="checkbox"
                checked={compliance}
                onChange={(e) => setCompliance(e.target.checked)}
                className="accent-cyan-400"
              />
              <span>HIPAA / SQLCipher Encryption</span>
            </label>
          </div>
        </div>

      </div>

      {/* Output Display */}
      <div className="pt-6 border-t border-slate-800 grid grid-cols-1 md:grid-cols-3 gap-4 bg-slate-950 p-4 rounded border border-slate-800/80">
        <div>
          <div className="text-slate-400 font-mono text-[11px] uppercase">Estimated Investment Band</div>
          <div className="text-2xl font-bold font-mono text-cyan-400 mt-1">
            ${totalCost.toLocaleString()} - ${(totalCost * 1.15).toLocaleString()}
          </div>
        </div>
        <div>
          <div className="text-slate-400 font-mono text-[11px] uppercase">Estimated Timeline</div>
          <div className="text-2xl font-bold font-mono text-emerald-400 mt-1">
            {weeks} - {weeks + 2} Weeks
          </div>
        </div>
        <div className="flex items-center">
          <a
            href={`/contact?estimate=$${totalCost}&weeks=${weeks}`}
            className="w-full text-center text-xs font-mono font-bold text-[#080C14] bg-cyan-400 hover:bg-cyan-300 py-3 rounded uppercase transition-colors"
          >
            Lock In Estimate & Scope &rarr;
          </a>
        </div>
      </div>

    </div>
  );
}
