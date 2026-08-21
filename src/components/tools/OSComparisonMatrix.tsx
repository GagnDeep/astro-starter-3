import { useState } from 'react';

interface FeatureComparison {
  category: string;
  feature: string;
  graphene: string;
  calyx: string;
  eos: string;
  stock: string;
  ios: string;
  description: string;
}

const comparisonData: FeatureComparison[] = [
  {
    category: 'Bootloader & Verified Boot',
    feature: 'AVB 2.0 Custom Root of Trust Key',
    graphene: 'Enforced (Full Lock)',
    calyx: 'Enforced (Full Lock)',
    eos: 'Partial / Vendor Dependent',
    stock: 'OEM Locked',
    ios: 'Hardware Locked',
    description: 'Ability to lock the bootloader using user/custom cryptographic signing keys.'
  },
  {
    category: 'Google Services & IPC',
    feature: 'Google Play Architecture',
    graphene: 'Unprivileged Sandboxed Layer',
    calyx: 'microG Signature Spoofing',
    eos: 'microG Signature Spoofing',
    stock: 'Privileged System App',
    ios: 'Apple Services Native',
    description: 'How app dependencies requiring Google APIs execute without system root privileges.'
  },
  {
    category: 'Memory Hardening',
    feature: 'Hardened Memory Allocator',
    graphene: 'hardened_malloc (Default)',
    calyx: 'AOSP Default (scudo)',
    eos: 'AOSP Default (jemalloc)',
    stock: 'AOSP Default (scudo)',
    ios: 'Apple Guard Malloc',
    description: 'Exploit mitigation against buffer overflows, use-after-free, and heap corruption.'
  },
  {
    category: 'Memory Hardening',
    feature: 'ARMv9 MTE Hardware Support',
    graphene: 'Enforced (Asynchronous/Sync)',
    calyx: 'Disabled',
    eos: 'Disabled',
    stock: 'Partial / Developer Only',
    ios: 'Unsupported in iOS SoCs',
    description: 'Hardware-enforced memory tagging on ARMv9 processors (Pixel 8 / 9).'
  },
  {
    category: 'Privacy Permissions',
    feature: 'Per-App Network Permission Toggle',
    graphene: 'Native OS Toggle',
    calyx: 'Datura Firewall',
    eos: 'Advanced Privacy Firewall',
    stock: 'Third-party VPN required',
    ios: 'Local Network Only',
    description: 'Ability to completely strip internet access permissions from any app.'
  },
  {
    category: 'Privacy Permissions',
    feature: 'Storage Scopes / Sandboxing',
    graphene: 'Storage Scopes Native',
    calyx: 'AOSP Scoped Storage',
    eos: 'AOSP Scoped Storage',
    stock: 'AOSP Scoped Storage',
    ios: 'App Sandbox Enforced',
    description: 'Restricting apps to fake virtual storage or specific selected files without full storage access.'
  },
  {
    category: 'Attestation & Verification',
    feature: 'Hardware Key Attestation',
    graphene: 'Auditor App (Hardware Key)',
    calyx: 'Basic Keystore Verification',
    eos: 'None',
    stock: 'Play Integrity API',
    ios: 'Apple DeviceCheck',
    description: 'Remote cryptographic proof that the hardware secure element is running genuine untampered OS.'
  },
  {
    category: 'Telemetry & Connections',
    feature: 'Default Telemetry & Captive Portal',
    graphene: 'GrapheneOS Servers / Zero Google',
    calyx: 'Calyx Servers / Zero Google',
    eos: '/e/ OS Servers / MicroG',
    stock: 'Google Server Telemetry',
    ios: 'Apple Server Telemetry',
    description: 'Servers contacted automatically for network checks, time sync, and DNS.'
  }
];

export default function OSComparisonMatrix() {
  const [selectedCategory, setSelectedCategory] = useState('All');

  const categories = ['All', 'Bootloader & Verified Boot', 'Google Services & IPC', 'Memory Hardening', 'Privacy Permissions', 'Attestation & Verification'];

  const filteredData = selectedCategory === 'All'
    ? comparisonData
    : comparisonData.filter((item) => item.category === selectedCategory);

  return (
    <div className="bg-[#111827] border border-slate-800 rounded-lg p-6 sm:p-8 text-slate-100 my-8">

      {/* Category Tabs */}
      <div className="flex flex-wrap gap-2 mb-6 border-b border-slate-800 pb-4">
        {categories.map((cat) => (
          <button
            key={cat}
            onClick={() => setSelectedCategory(cat)}
            className={`px-3 py-1.5 text-xs font-mono rounded transition-colors ${
              selectedCategory === cat
                ? 'bg-emerald-500/20 text-emerald-400 border border-emerald-500/40 font-bold'
                : 'bg-slate-900 text-slate-400 border border-slate-800 hover:text-slate-200'
            }`}
          >
            {cat}
          </button>
        ))}
      </div>

      {/* Comparison Grid */}
      <div className="space-y-4">
        {filteredData.map((item, idx) => (
          <div key={idx} className="p-5 bg-slate-900/80 border border-slate-800 rounded-lg">

            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 mb-3">
              <div>
                <span className="text-[10px] font-mono text-emerald-400 uppercase tracking-wider">{item.category}</span>
                <h4 className="text-base font-bold font-mono text-white">{item.feature}</h4>
              </div>
              <p className="text-xs text-slate-400 max-w-md">{item.description}</p>
            </div>

            <div className="grid grid-cols-2 sm:grid-cols-5 gap-2 text-xs font-mono pt-3 border-t border-slate-800">

              <div className="p-2.5 bg-slate-800/80 rounded border border-emerald-500/30">
                <span className="text-emerald-400 font-bold block text-[10px]">GRAPHENEOS</span>
                <span className="text-slate-100 text-[11px] font-semibold">{item.graphene}</span>
              </div>

              <div className="p-2.5 bg-slate-800/80 rounded border border-slate-700">
                <span className="text-amber-400 font-bold block text-[10px]">CALYXOS</span>
                <span className="text-slate-200 text-[11px]">{item.calyx}</span>
              </div>

              <div className="p-2.5 bg-slate-800/80 rounded border border-slate-700">
                <span className="text-sky-400 font-bold block text-[10px]">/E/OS</span>
                <span className="text-slate-200 text-[11px]">{item.eos}</span>
              </div>

              <div className="p-2.5 bg-slate-800/80 rounded border border-slate-700">
                <span className="text-rose-400 font-bold block text-[10px]">STOCK ANDROID</span>
                <span className="text-slate-300 text-[11px]">{item.stock}</span>
              </div>

              <div className="p-2.5 bg-slate-800/80 rounded border border-slate-700">
                <span className="text-purple-400 font-bold block text-[10px]">APPLE IOS</span>
                <span className="text-slate-300 text-[11px]">{item.ios}</span>
              </div>

            </div>

          </div>
        ))}
      </div>

    </div>
  );
}
