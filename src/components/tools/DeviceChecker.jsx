import React, { useState } from 'react';

const deviceDatabase = [
  { name: 'Google Pixel 9 Pro / XL', graphene: 'Official Production', calyx: 'Supported', titan: 'Titan M2', mte: 'Yes', patchEnd: 'August 2031' },
  { name: 'Google Pixel 9', graphene: 'Official Production', calyx: 'Supported', titan: 'Titan M2', mte: 'Yes', patchEnd: 'August 2031' },
  { name: 'Google Pixel 8a', graphene: 'Official Production', calyx: 'Supported', titan: 'Titan M2', mte: 'Yes', patchEnd: 'May 2031' },
  { name: 'Google Pixel 8 / 8 Pro', graphene: 'Official Production', calyx: 'Supported', titan: 'Titan M2', mte: 'Yes', patchEnd: 'October 2030' },
  { name: 'Google Pixel 7a / 7 / 7 Pro', graphene: 'Official Production', calyx: 'Supported', titan: 'Titan M2', mte: 'No', patchEnd: 'October 2027 / July 2028' },
  { name: 'Google Pixel 6a / 6 Pro', graphene: 'Extended Support', calyx: 'Supported', titan: 'Titan M1', mte: 'No', patchEnd: 'October 2026 / July 2027' },
  { name: 'Fairphone 5', graphene: 'NOT Supported', calyx: 'Official Support', titan: 'Qualcomm TEE', mte: 'No', patchEnd: '2031 (Target 2033)' },
  { name: 'Fairphone 4', graphene: 'NOT Supported', calyx: 'Official Support', titan: 'Qualcomm TEE', mte: 'No', patchEnd: 'December 2026' },
  { name: 'SHIFT6mq', graphene: 'NOT Supported', calyx: 'Alpha Support', titan: 'Qualcomm TEE', mte: 'No', patchEnd: 'Extended Community' },
  { name: 'Volla Phone X23', graphene: 'NOT Supported', calyx: 'NOT Supported', titan: 'None', mte: 'No', patchEnd: '2027' },
  { name: 'Purism Librem 5', graphene: 'NOT Supported', calyx: 'NOT Supported', titan: 'Smartcard', mte: 'No', patchEnd: 'Mainline Linux' },
  { name: 'PinePhone Pro', graphene: 'NOT Supported', calyx: 'NOT Supported', titan: 'None', mte: 'No', patchEnd: 'Rolling Community' },
];

export default function DeviceChecker() {
  const [searchTerm, setSearchTerm] = useState('');

  const filtered = deviceDatabase.filter(d =>
    d.name.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <div className="bg-slate-800 border border-slate-700 p-6 cut-corner font-mono text-xs text-slate-100">
      <div className="mb-4">
        <span className="text-sky-400 font-display font-bold text-sm block mb-1">COMPATIBILITY ENGINE</span>
        <h3 className="text-xl font-display font-bold text-slate-50">Device Compatibility Checker</h3>
        <p className="text-slate-400 text-xs mt-1">Search any device model to check GrapheneOS, CalyxOS, Titan M2, and patch status.</p>
      </div>

      <input
        type="text"
        placeholder="Type device name (e.g. Pixel 8a, Fairphone 5)..."
        value={searchTerm}
        onChange={(e) => setSearchTerm(e.target.value)}
        className="w-full bg-slate-950 border border-slate-700 p-3 text-slate-100 placeholder-slate-500 font-mono text-xs mb-6 focus:outline-none focus:border-sky-400"
      />

      <div className="overflow-x-auto border border-slate-700">
        <table className="w-full text-left font-mono text-xs">
          <thead className="bg-slate-950 text-sky-400 font-display border-b border-slate-700">
            <tr>
              <th className="p-3">Device Model</th>
              <th className="p-3">GrapheneOS</th>
              <th className="p-3">CalyxOS</th>
              <th className="p-3">Security HSM</th>
              <th className="p-3">MTE</th>
              <th className="p-3">Support End</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-800 bg-slate-900/90">
            {filtered.map((d, idx) => (
              <tr key={idx} className="hover:bg-slate-800/80">
                <td className="p-3 font-bold text-slate-100">{d.name}</td>
                <td className="p-3">
                  <span className={d.graphene.includes('NOT') ? 'text-red-400' : 'text-emerald-400 font-bold'}>
                    {d.graphene}
                  </span>
                </td>
                <td className="p-3">
                  <span className={d.calyx.includes('NOT') ? 'text-slate-500' : 'text-sky-400'}>
                    {d.calyx}
                  </span>
                </td>
                <td className="p-3 text-slate-300">{d.titan}</td>
                <td className="p-3">{d.mte === 'Yes' ? <span className="text-emerald-400">Yes</span> : <span className="text-slate-500">No</span>}</td>
                <td className="p-3 text-slate-300">{d.patchEnd}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
