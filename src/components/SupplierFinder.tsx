import React, { useState, useMemo } from 'react';

export interface SupplierItem {
  slug: string;
  name: string;
  short_name: string;
  tier: string;
  emirate: string;
  location: string;
  established: number;
  ownership: string;
  summary: string;
  categories: string[];
  capabilities: string[];
  certifications: string[];
  facilities: string;
  key_contracts: Array<{
    year: string;
    program: string;
    partner: string;
    description: string;
    status: string;
  }>;
  gap_notice?: string;
  website: string;
  featured?: boolean;
}

interface Props {
  suppliers: SupplierItem[];
  initialCategory?: string;
}

export default function SupplierFinder({ suppliers, initialCategory = '' }: Props) {
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedEmirate, setSelectedEmirate] = useState('ALL');
  const [selectedTier, setSelectedTier] = useState('ALL');
  const [selectedCategory, setSelectedCategory] = useState(initialCategory || 'ALL');

  // Extract unique emirates and tiers
  const emirates = useMemo(() => {
    const list = Array.from(new Set(suppliers.map(s => s.emirate)));
    return ['ALL', ...list];
  }, [suppliers]);

  const tiers = useMemo(() => {
    const list = Array.from(new Set(suppliers.map(s => s.tier)));
    return ['ALL', ...list];
  }, [suppliers]);

  const categories = useMemo(() => {
    const set = new Set<string>();
    suppliers.forEach(s => s.categories.forEach(c => set.add(c)));
    return ['ALL', ...Array.from(set)];
  }, [suppliers]);

  // Filtered suppliers
  const filteredSuppliers = useMemo(() => {
    return suppliers.filter(s => {
      // Search term
      if (searchTerm.trim() !== '') {
        const query = searchTerm.toLowerCase();
        const matchesName = s.name.toLowerCase().includes(query) || s.short_name.toLowerCase().includes(query);
        const matchesSummary = s.summary.toLowerCase().includes(query);
        const matchesCap = s.capabilities.some(c => c.toLowerCase().includes(query));
        const matchesCert = s.certifications.some(c => c.toLowerCase().includes(query));
        const matchesLocation = s.location.toLowerCase().includes(query);
        if (!matchesName && !matchesSummary && !matchesCap && !matchesCert && !matchesLocation) {
          return false;
        }
      }

      // Emirate
      if (selectedEmirate !== 'ALL' && s.emirate !== selectedEmirate) {
        return false;
      }

      // Tier
      if (selectedTier !== 'ALL' && s.tier !== selectedTier) {
        return false;
      }

      // Category
      if (selectedCategory !== 'ALL' && !s.categories.includes(selectedCategory)) {
        return false;
      }

      return true;
    });
  }, [suppliers, searchTerm, selectedEmirate, selectedTier, selectedCategory]);

  const resetFilters = () => {
    setSearchTerm('');
    setSelectedEmirate('ALL');
    setSelectedTier('ALL');
    setSelectedCategory('ALL');
  };

  return (
    <div className="w-full space-y-6">
      {/* Search and Filter Panel */}
      <div className="bg-[#FFFFFF] border-2 border-[#8A8375] p-5 shadow-sm space-y-4 tech-corner-box">
        <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-2 pb-3 border-b border-[#DDD8CE]">
          <div>
            <h2 className="text-xl font-bold font-heading text-[#12171C]">
              B2B SUPPLIER SEARCH & FILTER MATRIX
            </h2>
            <p className="text-xs text-[#48525D] font-mono">
              Filter 100% verified UAE defence & aerospace primary suppliers and subcontractors
            </p>
          </div>
          <div className="text-xs font-mono bg-[#EFECE6] px-3 py-1.5 border border-[#DDD8CE] font-semibold text-[#12171C]">
            MATCHED SUPPLIERS: <span className="text-[#927133] font-bold text-sm">{filteredSuppliers.length}</span> / {suppliers.length}
          </div>
        </div>

        {/* Filter Controls Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {/* Keyword Search */}
          <div className="space-y-1">
            <label htmlFor="supplier-search-input" className="block text-xs font-mono uppercase font-bold text-[#48525D]">
              Search Keyword
            </label>
            <input
              id="supplier-search-input"
              type="text"
              placeholder="e.g. AS9100, GEnx, Composites, UAV..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full px-3 py-2 text-sm bg-[#F8F7F4] border border-[#8A8375] rounded-none focus:outline-none focus:ring-2 focus:ring-[#927133] focus:border-transparent font-sans"
            />
          </div>

          {/* Category Filter */}
          <div className="space-y-1">
            <label htmlFor="supplier-category-select" className="block text-xs font-mono uppercase font-bold text-[#48525D]">
              Capability Sector
            </label>
            <select
              id="supplier-category-select"
              value={selectedCategory}
              onChange={(e) => setSelectedCategory(e.target.value)}
              className="w-full px-3 py-2 text-sm bg-[#F8F7F4] border border-[#8A8375] rounded-none focus:outline-none focus:ring-2 focus:ring-[#927133] font-sans"
            >
              <option value="ALL">All Capability Sectors</option>
              <option value="aerostructures-composites">Aerostructures & Composites</option>
              <option value="engine-component-mro">Engine & Subsystem MRO</option>
              <option value="autonomous-uav">Autonomous UAVs & Drones</option>
              <option value="defense-electronics-c4isr">Defense Electronics & C4ISR</option>
              <option value="space-satcom">Space & Satcom Systems</option>
            </select>
          </div>

          {/* Emirate Filter */}
          <div className="space-y-1">
            <label htmlFor="supplier-emirate-select" className="block text-xs font-mono uppercase font-bold text-[#48525D]">
              Emirate / Location
            </label>
            <select
              id="supplier-emirate-select"
              value={selectedEmirate}
              onChange={(e) => setSelectedEmirate(e.target.value)}
              className="w-full px-3 py-2 text-sm bg-[#F8F7F4] border border-[#8A8375] rounded-none focus:outline-none focus:ring-2 focus:ring-[#927133] font-sans"
            >
              {emirates.map(e => (
                <option key={e} value={e}>
                  {e === 'ALL' ? 'All Emirates' : e}
                </option>
              ))}
            </select>
          </div>

          {/* Tier Filter */}
          <div className="space-y-1">
            <label htmlFor="supplier-tier-select" className="block text-xs font-mono uppercase font-bold text-[#48525D]">
              Supplier Tier Level
            </label>
            <select
              id="supplier-tier-select"
              value={selectedTier}
              onChange={(e) => setSelectedTier(e.target.value)}
              className="w-full px-3 py-2 text-sm bg-[#F8F7F4] border border-[#8A8375] rounded-none focus:outline-none focus:ring-2 focus:ring-[#927133] font-sans"
            >
              {tiers.map(t => (
                <option key={t} value={t}>
                  {t === 'ALL' ? 'All Tier Levels' : t}
                </option>
              ))}
            </select>
          </div>
        </div>

        {/* Active Filters bar & Reset */}
        {(searchTerm || selectedEmirate !== 'ALL' || selectedTier !== 'ALL' || selectedCategory !== 'ALL') && (
          <div className="flex items-center justify-between pt-2 border-t border-[#DDD8CE] text-xs font-mono">
            <div className="flex flex-wrap items-center gap-2">
              <span className="text-[#6B737E]">ACTIVE FILTERS:</span>
              {searchTerm && <span className="bg-[#927133] text-white px-2 py-0.5 font-bold">"{searchTerm}"</span>}
              {selectedCategory !== 'ALL' && <span className="bg-[#1E262F] text-white px-2 py-0.5">{selectedCategory}</span>}
              {selectedEmirate !== 'ALL' && <span className="bg-[#1E262F] text-white px-2 py-0.5">{selectedEmirate}</span>}
              {selectedTier !== 'ALL' && <span className="bg-[#1E262F] text-white px-2 py-0.5">{selectedTier}</span>}
            </div>
            <button
              onClick={resetFilters}
              className="text-[#927133] font-bold hover:underline cursor-pointer"
            >
              RESET ALL FILTERS [X]
            </button>
          </div>
        )}
      </div>

      {/* Supplier Results Grid */}
      {filteredSuppliers.length === 0 ? (
        <div className="bg-[#FFFFFF] border-2 border-dashed border-[#8A8375] p-12 text-center space-y-4">
          <div className="w-12 h-12 mx-auto bg-[#EFECE6] flex items-center justify-center font-mono font-bold text-xl text-[#8A8375]">
            0
          </div>
          <h3 className="text-lg font-bold font-heading text-[#12171C]">
            No Suppliers Matched Your Parameters
          </h3>
          <p className="text-sm text-[#48525D] max-w-md mx-auto">
            No verified UAE aerospace entity in our directory currently matches your search query or selected tier/location filters.
          </p>
          <button
            onClick={resetFilters}
            className="px-4 py-2 bg-[#1E262F] text-white font-mono text-xs uppercase font-bold hover:bg-[#927133] transition-colors cursor-pointer"
          >
            Clear Filter Criteria
          </button>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {filteredSuppliers.map((supplier) => (
            <div
              key={supplier.slug}
              className="bg-[#FFFFFF] border border-[#DDD8CE] hover:border-[#927133] transition-all p-6 flex flex-col justify-between shadow-xs relative group tech-corner-box"
            >
              <div className="space-y-4">
                {/* Header Row */}
                <div className="flex justify-between items-start gap-2 border-b border-[#DDD8CE] pb-3">
                  <div>
                    <span className="text-[11px] font-mono text-[#927133] uppercase font-bold tracking-wider block">
                      {supplier.emirate} • EST. {supplier.established}
                    </span>
                    <h3 className="text-xl font-bold font-heading text-[#12171C] group-hover:text-[#927133] transition-colors">
                      <a href={`/suppliers/${supplier.slug}`}>
                        {supplier.name}
                      </a>
                    </h3>
                  </div>
                  <span className="text-[11px] font-mono bg-[#1E262F] text-white px-2 py-1 font-semibold whitespace-nowrap">
                    {supplier.tier}
                  </span>
                </div>

                {/* Summary */}
                <p className="text-sm text-[#48525D] line-clamp-3 leading-relaxed">
                  {supplier.summary}
                </p>

                {/* Certifications Pills */}
                <div className="space-y-1">
                  <span className="text-[11px] font-mono uppercase text-[#6B737E] font-bold block">
                    Verified Certifications:
                  </span>
                  <div className="flex flex-wrap gap-1">
                    {supplier.certifications.map((cert) => (
                      <span key={cert} className="badge-verified text-[10px]">
                        ✓ {cert}
                      </span>
                    ))}
                  </div>
                </div>

                {/* Capabilities Badges */}
                <div className="space-y-1">
                  <span className="text-[11px] font-mono uppercase text-[#6B737E] font-bold block">
                    Core Capabilities:
                  </span>
                  <div className="flex flex-wrap gap-1.5">
                    {supplier.capabilities.slice(0, 4).map((cap) => (
                      <span
                        key={cap}
                        className="bg-[#EFECE6] text-[#12171C] text-[11px] font-sans px-2 py-0.5 border border-[#DDD8CE]"
                      >
                        {cap}
                      </span>
                    ))}
                    {supplier.capabilities.length > 4 && (
                      <span className="text-[10px] font-mono text-[#6B737E] self-center">
                        +{supplier.capabilities.length - 4} more
                      </span>
                    )}
                  </div>
                </div>

                {/* Gap Notice if present */}
                {supplier.gap_notice && (
                  <div className="badge-confirmation w-full text-[11px] p-2">
                    ⚠️ Data Gap: {supplier.gap_notice}
                  </div>
                )}
              </div>

              {/* Action Buttons */}
              <div className="pt-4 mt-4 border-t border-[#DDD8CE] flex items-center justify-between gap-2 text-xs font-mono">
                <a
                  href={`/suppliers/${supplier.slug}`}
                  className="font-bold text-[#12171C] hover:text-[#927133] underline flex items-center gap-1"
                >
                  VIEW FULL PROFILE & CITATIONS →
                </a>
                <a
                  href={`/rfi?supplier=${encodeURIComponent(supplier.name)}`}
                  className="bg-[#927133] hover:bg-[#6E5322] text-white px-3 py-1.5 font-bold transition-colors"
                >
                  REQUEST RFI
                </a>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
