import React, { useState } from 'react';

const osFeatures = [
  { feature: 'Hardened Memory Allocator (hardened_malloc)', graphene: true, calyx: false, linux: false, stock: false },
  { feature: 'ARM Memory Tagging Extensions (MTE)', graphene: true, calyx: false, linux: false, stock: false },
  { feature: 'Unprivileged Sandboxed Google Play Services', graphene: true, calyx: false, linux: false, stock: false },
  { feature: 'microG Framework Support', graphene: false, calyx: true, linux: false, stock: false },
  { feature: 'Android Verified Boot 2.0 with Custom Key', graphene: true, calyx: true, linux: false, stock: true },
  { feature: 'Fresh Exec Spawning (Protects ASLR)', graphene: true, calyx: false, linux: false, stock: false },
  { feature: 'Physical Hardware Kill Switches', graphene: false, calyx: false, linux: true, stock: false },
  { feature: 'App Sandboxing & SELinux Mandatory Access', graphene: true, calyx: true, linux: false, stock: true },
  { feature: 'Per-Probe Wi-Fi MAC Address Randomization', graphene: true, calyx: false, linux: false, stock: false },
  { feature: 'Auto-Reboot Timer in BFU State', graphene: true, calyx: true, linux: false, stock: false },
];

export default function OsMatrix() {
  const [filter, setFilter] = useState('all');

  return (
    <div className="bg-slate-800 border border-slate-700 p-6 cut-corner font-mono text-xs text-slate-100">
      <div className="mb-4">
        <span className="text-sky-400 font-display font-bold text-sm block mb-1">OS COMPARISON ENGINE</span>
        <h3 className="text-xl font-display font-bold text-slate-50">Mobile OS Feature & Hardening Matrix</h3>
        <p className="text-slate-400 text-xs mt-1">Comparing GrapheneOS, CalyxOS, Mobile Linux, and Stock Android across core security boundaries.</p>
      </div>

      <div className="overflow-x-auto border border-slate-700">
        <table className="w-full text-left font-mono text-xs">
          <thead className="bg-slate-950 text-sky-400 font-display border-b border-slate-700">
            <tr>
              <th className="p-3">Security Feature / Boundary</th>
              <th className="p-3 text-center">GrapheneOS</th>
              <th className="p-3 text-center">CalyxOS</th>
              <th className="p-3 text-center">Mobile Linux</th>
              <th className="p-3 text-center">Stock Android</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-800 bg-slate-900/90">
            {osFeatures.map((f, idx) => (
              <tr key={idx} className="hover:bg-slate-800/80">
                <td className="p-3 font-bold text-slate-100">{f.feature}</td>
                <td className="p-3 text-center">{f.graphene ? <span className="text-emerald-400 font-bold">✓ Yes</span> : <span className="text-slate-600">✗ No</span>}</td>
                <td className="p-3 text-center">{f.calyx ? <span className="text-sky-400 font-bold">✓ Yes</span> : <span className="text-slate-600">✗ No</span>}</td>
                <td className="p-3 text-center">{f.linux ? <span className="text-amber-400 font-bold">✓ Yes</span> : <span className="text-slate-600">✗ No</span>}</td>
                <td className="p-3 text-center">{f.stock ? <span className="text-slate-300">✓ Yes</span> : <span className="text-slate-600">✗ No</span>}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
