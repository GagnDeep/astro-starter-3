import React, { useState } from 'react';

const appAlternatives = [
  { proprietary: 'Google Chrome / Safari', openSource: 'Vanadium (GrapheneOS) / Cromite / Mull', license: 'GPL / Open Source', track: 'Zero tracking, hardened sandboxing' },
  { proprietary: 'Google Maps / Apple Maps', openSource: 'Organic Maps / OsmAnd', license: 'Apache / MIT', track: 'Offline vector maps, no location history logging' },
  { proprietary: 'WhatsApp / Telegram', openSource: 'Signal / SimpleX Chat', license: 'GPLv3', track: 'End-to-end encrypted, zero metadata storage' },
  { proprietary: 'Gmail / Outlook', openSource: 'K-9 Mail / Thunderbird Mobile', license: 'Apache 2.0', track: 'Open PGP support, zero ad parsing' },
  { proprietary: 'Google Photos / iCloud', openSource: 'Aves Libre / Fossify Gallery', license: 'MIT', track: 'Local offline metadata stripping' },
  { proprietary: 'Google Drive / Dropbox', openSource: 'Nextcloud / Cryptomator', license: 'GPLv3', track: 'Client-side AES-256 zero-knowledge encryption' },
  { proprietary: 'YouTube App', openSource: 'NewPipe / LibreTube', license: 'GPLv3', track: 'No Google account requirement, background audio' },
];

export default function AppAlternatives() {
  const [query, setQuery] = useState('');

  const filtered = appAlternatives.filter(a =>
    a.proprietary.toLowerCase().includes(query.toLowerCase()) ||
    a.openSource.toLowerCase().includes(query.toLowerCase())
  );

  return (
    <div className="bg-slate-800 border border-slate-700 p-6 cut-corner font-mono text-xs text-slate-100">
      <div className="mb-4">
        <span className="text-sky-400 font-display font-bold text-sm block mb-1">APP ALTERNATIVES FINDER</span>
        <h3 className="text-xl font-display font-bold text-slate-50">Open-Source App Alternatives Finder</h3>
        <p className="text-slate-400 text-xs mt-1">Find privacy-respecting, open-source replacements for proprietary Android apps.</p>
      </div>

      <input
        type="text"
        placeholder="Search proprietary app (e.g. Chrome, WhatsApp, Google Drive)..."
        value={query}
        onChange={(e) => setQuery(e.target.value)}
        className="w-full bg-slate-950 border border-slate-700 p-3 text-slate-100 placeholder-slate-500 font-mono text-xs mb-6 focus:outline-none focus:border-sky-400"
      />

      <div className="overflow-x-auto border border-slate-700">
        <table className="w-full text-left font-mono text-xs">
          <thead className="bg-slate-950 text-sky-400 font-display border-b border-slate-700">
            <tr>
              <th className="p-3">Proprietary App</th>
              <th className="p-3">Recommended Open Source Alternative</th>
              <th className="p-3">License</th>
              <th className="p-3">Privacy Benefit</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-800 bg-slate-900/90">
            {filtered.map((item, idx) => (
              <tr key={idx} className="hover:bg-slate-800/80">
                <td className="p-3 font-bold text-slate-300">{item.proprietary}</td>
                <td className="p-3 font-bold text-sky-400">{item.openSource}</td>
                <td className="p-3 text-amber-400">{item.license}</td>
                <td className="p-3 text-slate-300">{item.track}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
