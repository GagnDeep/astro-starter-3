import { useState } from 'react';

interface DeviceSpecs {
  id: string;
  name: string;
  brand: string;
  osCompatibility: string[];
  titanM2: boolean;
  avbCustomKeys: boolean;
  mteSupport: boolean;
  supportEndYear: number;
  soc: string;
  eSimIsolated: boolean;
  status: 'Recommended' | 'Supported' | 'Caution' | 'Not Recommended';
  notes: string;
}

const devicesData: DeviceSpecs[] = [
  {
    id: 'pixel-9-pro',
    name: 'Google Pixel 9 Pro / Pro XL',
    brand: 'Google',
    osCompatibility: ['GrapheneOS', 'Stock Hardened'],
    titanM2: true,
    avbCustomKeys: true,
    mteSupport: true,
    supportEndYear: 2031,
    soc: 'Google Tensor G4 (ARMv9.2)',
    eSimIsolated: true,
    status: 'Recommended',
    notes: 'Gold standard for hardware attestation and ARMv9 MTE memory safety.'
  },
  {
    id: 'pixel-8a',
    name: 'Google Pixel 8a',
    brand: 'Google',
    osCompatibility: ['GrapheneOS', 'CalyxOS', 'Stock Hardened'],
    titanM2: true,
    avbCustomKeys: true,
    mteSupport: true,
    supportEndYear: 2031,
    soc: 'Google Tensor G3 (ARMv9)',
    eSimIsolated: true,
    status: 'Recommended',
    notes: 'Best value for 7-year security patch commitments and MTE.'
  },
  {
    id: 'pixel-8-pro',
    name: 'Google Pixel 8 / 8 Pro',
    brand: 'Google',
    osCompatibility: ['GrapheneOS', 'CalyxOS', 'Stock Hardened'],
    titanM2: true,
    avbCustomKeys: true,
    mteSupport: true,
    supportEndYear: 2030,
    soc: 'Google Tensor G3 (ARMv9)',
    eSimIsolated: true,
    status: 'Recommended',
    notes: 'Full GrapheneOS production support; hardware key attestation verified.'
  },
  {
    id: 'fairphone-5',
    name: 'Fairphone 5',
    brand: 'Fairphone',
    osCompatibility: ['/e/OS', 'CalyxOS', 'Ubuntu Touch', 'Stock'],
    titanM2: false,
    avbCustomKeys: true,
    mteSupport: false,
    supportEndYear: 2033,
    soc: 'Qualcomm QCM6490 (ARMv8)',
    eSimIsolated: false,
    status: 'Supported',
    notes: 'Excellent 10-year repairability; lacks Titan M2 secure element and MTE.'
  },
  {
    id: 'pixel-7a',
    name: 'Google Pixel 7a',
    brand: 'Google',
    osCompatibility: ['GrapheneOS', 'CalyxOS'],
    titanM2: true,
    avbCustomKeys: true,
    mteSupport: false,
    supportEndYear: 2028,
    soc: 'Google Tensor G2 (ARMv8)',
    eSimIsolated: true,
    status: 'Supported',
    notes: 'Solid hardware security; Tensor G2 lacks ARMv9 MTE hardware support.'
  },
  {
    id: 'shift8',
    name: 'Shiftphone SHIFT8',
    brand: 'Shift',
    osCompatibility: ['ShiftOS-L', '/e/OS', 'CalyxOS (In Progress)'],
    titanM2: false,
    avbCustomKeys: true,
    mteSupport: false,
    supportEndYear: 2032,
    soc: 'Qualcomm QCM6490 (ARMv8)',
    eSimIsolated: false,
    status: 'Supported',
    notes: 'Modular repairable design with custom AVB key locking support.'
  },
  {
    id: 'nitrophone-5',
    name: 'NitroPhone 5 (Google Pixel 8/9 Commercial)',
    brand: 'Nitrokey',
    osCompatibility: ['GrapheneOS (Pre-installed)'],
    titanM2: true,
    avbCustomKeys: true,
    mteSupport: true,
    supportEndYear: 2031,
    soc: 'Google Tensor G3 / G4',
    eSimIsolated: true,
    status: 'Recommended',
    notes: 'Turnkey pre-configured GrapheneOS device with physical tamper seals.'
  },
  {
    id: 'pinephone-pro',
    name: 'PinePhone Pro',
    brand: 'Pine64',
    osCompatibility: ['PostmarketOS', 'Manjaro ARM', 'Sailfish OS'],
    titanM2: false,
    avbCustomKeys: false,
    mteSupport: false,
    supportEndYear: 2026,
    soc: 'Rockchip RK3399S',
    eSimIsolated: false,
    status: 'Not Recommended',
    notes: 'Mainline Linux research device; lacks verified boot, hardware keystore sandboxing, or baseband memory isolation.'
  }
];

export default function CompatibilityChecker() {
  const [search, setSearch] = useState('');
  const [selectedOS, setSelectedOS] = useState('All');
  const [mteOnly, setMteOnly] = useState(false);
  const [titanOnly, setTitanOnly] = useState(false);

  const filteredDevices = devicesData.filter((dev) => {
    const matchesSearch = dev.name.toLowerCase().includes(search.toLowerCase()) || dev.soc.toLowerCase().includes(search.toLowerCase());
    const matchesOS = selectedOS === 'All' || dev.osCompatibility.some((os) => os.toLowerCase().includes(selectedOS.toLowerCase()));
    const matchesMte = !mteOnly || dev.mteSupport;
    const matchesTitan = !titanOnly || dev.titanM2;
    return matchesSearch && matchesOS && matchesMte && matchesTitan;
  });

  return (
    <div className="bg-[#111827] border border-slate-800 rounded-lg p-6 sm:p-8 text-slate-100 my-8">

      {/* Controls Header */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-6">
        <div className="md:col-span-2">
          <label className="block text-xs font-mono text-slate-400 mb-1">Search Device / SoC</label>
          <input
            type="text"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search Pixel 9, Fairphone, Tensor..."
            className="w-full bg-slate-900 border border-slate-700 rounded px-3 py-2 text-sm text-slate-100 font-mono focus:border-emerald-500 focus:outline-none"
          />
        </div>

        <div>
          <label className="block text-xs font-mono text-slate-400 mb-1">Target Operating System</label>
          <select
            value={selectedOS}
            onChange={(e) => setSelectedOS(e.target.value)}
            className="w-full bg-slate-900 border border-slate-700 rounded px-3 py-2 text-sm text-slate-100 font-mono focus:border-emerald-500 focus:outline-none"
          >
            <option value="All">All Operating Systems</option>
            <option value="GrapheneOS">GrapheneOS</option>
            <option value="CalyxOS">CalyxOS</option>
            <option value="/e/OS">/e/OS</option>
            <option value="PostmarketOS">PostmarketOS / Linux</option>
          </select>
        </div>

        <div className="flex flex-col justify-end space-y-2 pt-1 font-mono text-xs">
          <label className="flex items-center gap-2 cursor-pointer text-slate-300">
            <input
              type="checkbox"
              checked={mteOnly}
              onChange={(e) => setMteOnly(e.target.checked)}
              className="rounded bg-slate-900 border-slate-700 text-emerald-500 focus:ring-0"
            />
            Require ARMv9 MTE
          </label>
          <label className="flex items-center gap-2 cursor-pointer text-slate-300">
            <input
              type="checkbox"
              checked={titanOnly}
              onChange={(e) => setTitanOnly(e.target.checked)}
              className="rounded bg-slate-900 border-slate-700 text-emerald-500 focus:ring-0"
            />
            Require Titan M2 / Secure Element
          </label>
        </div>
      </div>

      {/* Results Count */}
      <div className="flex items-center justify-between text-xs font-mono text-slate-400 pb-3 border-b border-slate-800 mb-6">
        <span>SHOWING {filteredDevices.length} OF {devicesData.length} HARDWARE TARGETS</span>
        <span className="text-[11px] text-slate-400">Database updated: Feb 2025</span>
      </div>

      {/* Device Cards Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {filteredDevices.map((dev) => (
          <div key={dev.id} className="p-5 bg-slate-900/80 border border-slate-800 rounded-lg hover:border-slate-700 transition-colors">

            <div className="flex items-start justify-between gap-2 mb-3">
              <div>
                <a href={`/devices/${dev.id}`} className="font-bold text-base font-mono text-white hover:text-emerald-400 transition-colors">
                  {dev.name}
                </a>
                <p className="text-xs text-slate-400 font-mono mt-0.5">{dev.soc}</p>
              </div>

              <span className={`shrink-0 text-[10px] font-mono px-2 py-0.5 rounded border ${
                dev.status === 'Recommended'
                  ? 'badge-verified'
                  : dev.status === 'Supported'
                  ? 'badge-neutral'
                  : 'badge-warning'
              }`}>
                {dev.status}
              </span>
            </div>

            <p className="text-xs text-slate-300 mb-4 line-clamp-2 leading-relaxed">
              {dev.notes}
            </p>

            {/* Spec Matrix Pills */}
            <div className="grid grid-cols-2 gap-2 text-[11px] font-mono mb-4 pt-3 border-t border-slate-800/80">
              <div>
                <span className="text-slate-400 block text-[10px]">VERIFIED BOOT LOCK</span>
                <span className={dev.avbCustomKeys ? 'text-emerald-400' : 'text-rose-400'}>
                  {dev.avbCustomKeys ? '✓ Custom Key Lock' : '✗ Bootloader Lock Risk'}
                </span>
              </div>
              <div>
                <span className="text-slate-400 block text-[10px]">SECURE ELEMENT</span>
                <span className={dev.titanM2 ? 'text-emerald-400' : 'text-amber-400'}>
                  {dev.titanM2 ? '✓ Titan M2 Hardware' : 'Standard Keystore'}
                </span>
              </div>
              <div>
                <span className="text-slate-400 block text-[10px]">ARMv9 MTE</span>
                <span className={dev.mteSupport ? 'text-emerald-400' : 'text-slate-400'}>
                  {dev.mteSupport ? '✓ MTE Hardware Enforced' : 'No Hardware MTE'}
                </span>
              </div>
              <div>
                <span className="text-slate-400 block text-[10px]">SUPPORT LIFESPAN</span>
                <span className="text-slate-200">Through {dev.supportEndYear}</span>
              </div>
            </div>

            {/* Compatible OS Badges */}
            <div className="flex flex-wrap gap-1.5 pt-2">
              {dev.osCompatibility.map((os, i) => (
                <span key={i} className="px-2 py-0.5 bg-slate-800 text-slate-300 border border-slate-700 text-[10px] font-mono rounded">
                  {os}
                </span>
              ))}
            </div>

          </div>
        ))}
      </div>

      {filteredDevices.length === 0 && (
        <div className="p-8 text-center bg-slate-900 border border-slate-800 rounded font-mono text-sm text-slate-400">
          No hardware target matched your filter combination. Try clearing MTE or Titan M2 requirements.
        </div>
      )}

    </div>
  );
}
