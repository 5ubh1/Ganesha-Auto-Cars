import { useMemo, useState } from 'react';
import { Calculator, Eye, Search } from 'lucide-react';
import { BodyCategory, CarUnit, TransmissionType } from '../types/showroom';
import { formatKm, formatRupiah } from '../utils/formatters';
import { ShowroomImage } from './ShowroomImage';

interface CatalogSectionProps {
  units: CarUnit[];
  onSelectUnitDetail: (unit: CarUnit) => void;
  onSimulateCredit: (unitId: string) => void;
  onBookTestDrive: (unitId: string) => void;
}

type CategoryFilter = 'Semua' | BodyCategory;
type TransmissionFilter = 'Semua' | TransmissionType;
type SortOption = 'featured' | 'price-asc' | 'price-desc' | 'year-desc';

const CATEGORY_TABS: CategoryFilter[] = ['Semua', 'SUV', 'MPV', 'Hatchback & Sedan'];

export function CatalogSection({
  units,
  onSelectUnitDetail,
  onSimulateCredit,
  onBookTestDrive,
}: CatalogSectionProps) {
  const [categoryFilter, setCategoryFilter] = useState<CategoryFilter>('Semua');
  const [transmissionFilter, setTransmissionFilter] = useState<TransmissionFilter>('Semua');
  const [sortOption, setSortOption] = useState<SortOption>('featured');
  const [searchQuery, setSearchQuery] = useState('');

  const filteredUnits = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    const list = units.filter((unit) => {
      const matchCategory = categoryFilter === 'Semua' || unit.category === categoryFilter;
      const matchTransmission =
        transmissionFilter === 'Semua' || unit.transmission === transmissionFilter;
      const matchQuery =
        !q ||
        `${unit.brand} ${unit.model} ${unit.variant} ${unit.year} ${unit.color}`
          .toLowerCase()
          .includes(q);
      return matchCategory && matchTransmission && matchQuery;
    });

    return [...list].sort((a, b) => {
      if (sortOption === 'price-asc') return a.creditPrice - b.creditPrice;
      if (sortOption === 'price-desc') return b.creditPrice - a.creditPrice;
      if (sortOption === 'year-desc') return b.year - a.year;
      if (a.featured !== b.featured) return a.featured ? -1 : 1;
      return b.year - a.year;
    });
  }, [units, categoryFilter, transmissionFilter, sortOption, searchQuery]);

  const photographedFeatured = useMemo(
    () => filteredUnits.filter((unit) => Boolean(unit.imageUrl)),
    [filteredUnits]
  );

  const stockTableUnits = useMemo(
    () => filteredUnits.filter((unit) => !unit.imageUrl),
    [filteredUnits]
  );

  const resetFilters = () => {
    setCategoryFilter('Semua');
    setTransmissionFilter('Semua');
    setSortOption('featured');
    setSearchQuery('');
  };

  const renderStatusText = (status: CarUnit['status']) => {
    if (status === 'Tersedia') {
      return <span className="text-[#0F6E4B] dark:text-[#34D399] font-medium">Tersedia</span>;
    }
    if (status === 'Booked') {
      return <span className="text-[#B45309] dark:text-[#FBBF24] font-medium">Booked</span>;
    }
    return <span className="text-[#6B7280] dark:text-[#9CA3AF] font-medium">Terjual</span>;
  };

  return (
    <section
      id="katalog"
      className="py-14 sm:py-16 bg-[#F6F6F7] dark:bg-[#0B0B0D] border-b border-[#E6E6EA] dark:border-white/10 transition-colors duration-200"
    >
      <div className="max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
          <div>
            <p className="text-xs font-medium text-[#6B6D76] dark:text-[#9C9EA8]">
              Inventaris Pilihan · WTC Mangga Dua Lantai 5
            </p>
            <h2 className="mt-2 font-display text-2xl sm:text-3xl font-bold tracking-tight text-[#141416] dark:text-white text-balance">
              Katalog Unit Siap Pakai
            </h2>
          </div>
          <p className="text-sm text-[#52545C] dark:text-[#A1A3AC] max-w-md">
            Seluruh unit dapat dicek langsung bersama mekanik pilihan Anda. Klik Hitung Kredit untuk melihat estimasi DP dan angsuran bulanan.
          </p>
        </div>

        {/* Filter & Search Bar */}
        <div className="mt-8 p-4 bg-white dark:bg-[#14151A] border border-[#E6E6EA] dark:border-white/10 rounded-2xl flex flex-col lg:flex-row lg:items-center justify-between gap-4">
          <div
            className="flex flex-wrap items-center gap-1.5 p-1 bg-[#F6F6F7] dark:bg-[#0B0B0D] rounded-xl"
            role="tablist"
            aria-label="Filter kategori mobil"
          >
            {CATEGORY_TABS.map((tab) => {
              const active = categoryFilter === tab;
              return (
                <button
                  key={tab}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => setCategoryFilter(tab)}
                  className={`px-3.5 py-2 text-xs font-semibold rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                    active
                      ? 'bg-[#141416] text-white dark:bg-[#EE4E26] dark:text-white shadow-sm'
                      : 'text-[#52545C] dark:text-[#9C9EA8] hover:text-[#141416] dark:hover:text-white'
                  }`}
                >
                  {tab}
                </button>
              );
            })}
          </div>

          <div className="flex flex-wrap sm:flex-nowrap items-center gap-3">
            <div className="relative flex-1 sm:w-56">
              <Search
                className="w-4 h-4 text-[#6B7280] dark:text-[#9C9EA8] absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none"
                aria-hidden="true"
              />
              <input
                type="search"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Cari merek atau tipe..."
                aria-label="Cari merek atau tipe mobil"
                className="w-full pl-9 pr-3 py-2 text-xs bg-[#F6F6F7] dark:bg-[#1B1C22] border border-[#E6E6EA] dark:border-white/10 rounded-lg text-[#141416] dark:text-white placeholder:text-[#767D87] focus:outline-none focus:ring-2 focus:ring-[#EE4E26]"
              />
            </div>

            <select
              value={transmissionFilter}
              onChange={(e) => setTransmissionFilter(e.target.value as TransmissionFilter)}
              aria-label="Filter transmisi"
              className="px-3 py-2 text-xs font-medium bg-[#F6F6F7] dark:bg-[#1B1C22] border border-[#E6E6EA] dark:border-white/10 rounded-lg text-[#141416] dark:text-white focus:outline-none focus:ring-2 focus:ring-[#EE4E26] cursor-pointer"
            >
              <option value="Semua">Semua Transmisi</option>
              <option value="Otomatis">Otomatis</option>
              <option value="Manual">Manual</option>
            </select>

            <select
              value={sortOption}
              onChange={(e) => setSortOption(e.target.value as SortOption)}
              aria-label="Urutkan unit"
              className="px-3 py-2 text-xs font-medium bg-[#F6F6F7] dark:bg-[#1B1C22] border border-[#E6E6EA] dark:border-white/10 rounded-lg text-[#141416] dark:text-white focus:outline-none focus:ring-2 focus:ring-[#EE4E26] cursor-pointer"
            >
              <option value="featured">Urutan Unggulan</option>
              <option value="price-asc">Harga Terendah</option>
              <option value="price-desc">Harga Tertinggi</option>
              <option value="year-desc">Tahun Terbaru</option>
            </select>
          </div>
        </div>

        {/* Empty State */}
        {filteredUnits.length === 0 ? (
          <div className="mt-8 p-10 bg-white dark:bg-[#14151A] border border-[#E6E6EA] dark:border-white/10 rounded-2xl text-center">
            <p className="font-display text-lg font-semibold text-[#141416] dark:text-white">
              Unit yang sesuai filter belum ditemukan
            </p>
            <p className="mt-1.5 text-sm text-[#52545C] dark:text-[#9C9EA8]">
              Coba ubah kata kunci pencarian atau tampilkan semua kategori showroom.
            </p>
            <button
              type="button"
              onClick={resetFilters}
              className="mt-4 px-5 py-2 text-xs font-semibold text-white bg-[#EE4E26] hover:bg-[#D43E1A] rounded-full transition-colors cursor-pointer"
            >
              Reset Filter
            </button>
          </div>
        ) : (
          <>
            {/* Featured Photographed Units Grid */}
            {photographedFeatured.length > 0 && (
              <div className="mt-8 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-7">
                {photographedFeatured.map((unit) => (
                  <article
                    key={unit.id}
                    className="group bg-white dark:bg-[#14151A] border border-[#E6E6EA] dark:border-white/10 rounded-2xl overflow-hidden flex flex-col transition-transform duration-150 hover:-translate-y-0.5"
                  >
                    <div className="aspect-[4/3] w-full bg-[#ECECEF] dark:bg-[#1D1E24] overflow-hidden">
                      <ShowroomImage
                        src={unit.imageUrl}
                        alt={`${unit.brand} ${unit.model} ${unit.variant} ${unit.year}`}
                        className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-[1.02]"
                        fallbackTitle={`${unit.brand} ${unit.model}`}
                        fallbackSubtitle={`${unit.year} · ${unit.variant}`}
                      />
                    </div>

                    <div className="p-5 flex-1 flex flex-col justify-between">
                      <div>
                        <p className="text-xs text-[#6B6D76] dark:text-[#9C9EA8] truncate">
                          <span>{unit.year}</span>
                          <span className="mx-1.5" aria-hidden="true">·</span>
                          <span className="tabular-nums">{formatKm(unit.mileageKm)}</span>
                          <span className="mx-1.5" aria-hidden="true">·</span>
                          <span>{unit.transmission}</span>
                          <span className="mx-1.5" aria-hidden="true">·</span>
                          {renderStatusText(unit.status)}
                        </p>

                        <h3 className="mt-2 font-display text-lg font-bold text-[#141416] dark:text-white leading-snug">
                          {unit.brand} {unit.model}
                        </h3>
                        <p className="text-xs text-[#6B6D76] dark:text-[#9C9EA8] mt-0.5 truncate">
                          {unit.variant}
                        </p>

                        <div className="mt-4 pt-4 border-t border-[#E6E6EA] dark:border-white/10 flex items-baseline justify-between gap-2">
                          <div>
                            <p className="text-[11px] text-[#6B6D76] dark:text-[#9C9EA8]">
                              Harga Kredit
                            </p>
                            <p className="font-mono text-base font-bold text-[#EE4E26] tabular-nums">
                              {formatRupiah(unit.creditPrice)}
                            </p>
                          </div>
                          <div className="text-right">
                            <p className="text-[11px] text-[#6B6D76] dark:text-[#9C9EA8]">
                              Harga Tunai
                            </p>
                            <p className="font-mono text-sm font-medium text-[#141416] dark:text-[#E4E4E7] tabular-nums">
                              {formatRupiah(unit.cashPrice)}
                            </p>
                          </div>
                        </div>
                      </div>

                      <div className="mt-5 grid grid-cols-2 gap-2.5">
                        <button
                          type="button"
                          onClick={() => onSelectUnitDetail(unit)}
                          className="inline-flex items-center justify-center gap-1.5 px-3 py-2.5 text-xs font-semibold text-[#141416] dark:text-white bg-[#F6F6F7] dark:bg-[#1D1E24] hover:bg-[#ECECEF] dark:hover:bg-[#272932] border border-[#E6E6EA] dark:border-white/10 rounded-full transition-colors whitespace-nowrap cursor-pointer"
                        >
                          <Eye className="w-3.5 h-3.5" aria-hidden="true" />
                          <span>Lihat Detail</span>
                        </button>
                        <button
                          type="button"
                          onClick={() => onSimulateCredit(unit.id)}
                          className="inline-flex items-center justify-center gap-1.5 px-3 py-2.5 text-xs font-semibold text-white bg-[#141416] dark:bg-[#EE4E26] hover:bg-[#2C2D33] dark:hover:bg-[#D43E1A] rounded-full transition-colors whitespace-nowrap cursor-pointer"
                        >
                          <Calculator className="w-3.5 h-3.5" aria-hidden="true" />
                          <span>Hitung Kredit</span>
                        </button>
                      </div>
                    </div>
                  </article>
                ))}
              </div>
            )}

            {/* Structured Showroom Price List */}
            {stockTableUnits.length > 0 && (
              <div className="mt-10 bg-white dark:bg-[#14151A] border border-[#E6E6EA] dark:border-white/10 rounded-2xl overflow-hidden">
                <div className="px-5 py-4 border-b border-[#E6E6EA] dark:border-white/10 flex flex-col sm:flex-row sm:items-center justify-between gap-2">
                  <div>
                    <h3 className="font-display text-lg font-bold text-[#141416] dark:text-white">
                      Daftar Stok Ready Lainnya di Showroom
                    </h3>
                    <p className="text-xs text-[#6B6D76] dark:text-[#9C9EA8] mt-0.5">
                      Klik tombol aksi untuk melihat inspeksi lengkap, simulasi kredit, atau booking test drive.
                    </p>
                  </div>
                  <p className="text-xs font-mono text-[#6B6D76] dark:text-[#9C9EA8] tabular-nums">
                    {stockTableUnits.length} unit tersedia di daftar
                  </p>
                </div>

                <div className="overflow-x-auto">
                  <table className="w-full text-left border-collapse">
                    <thead>
                      <tr className="border-b border-[#E6E6EA] dark:border-white/10 bg-[#F6F6F7] dark:bg-[#1B1C22] text-[11px] font-semibold text-[#6B6D76] dark:text-[#9C9EA8]">
                        <th className="py-3 px-5">Unit & Varian</th>
                        <th className="py-3 px-4">Tahun / KM</th>
                        <th className="py-3 px-4">Harga Kredit</th>
                        <th className="py-3 px-4">Harga Tunai</th>
                        <th className="py-3 px-4">Status</th>
                        <th className="py-3 px-5 text-right">Aksi</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-[#E6E6EA] dark:divide-white/10 text-sm">
                      {stockTableUnits.map((unit) => (
                        <tr
                          key={unit.id}
                          className="hover:bg-[#FAFAFB] dark:hover:bg-white/[0.03] transition-colors"
                        >
                          <td className="py-3.5 px-5">
                            <p className="font-semibold text-[#141416] dark:text-white">
                              {unit.brand} {unit.model}
                            </p>
                            <p className="text-xs text-[#6B6D76] dark:text-[#9C9EA8]">
                              <span>{unit.variant}</span>
                              <span className="mx-1.5" aria-hidden="true">·</span>
                              <span>{unit.transmission}</span>
                              <span className="mx-1.5" aria-hidden="true">·</span>
                              <span>{unit.fuel}</span>
                            </p>
                          </td>
                          <td className="py-3.5 px-4 text-xs text-[#52545C] dark:text-[#C5C7D0] tabular-nums whitespace-nowrap">
                            {unit.year} · {formatKm(unit.mileageKm)}
                          </td>
                          <td className="py-3.5 px-4 font-mono text-sm font-bold text-[#EE4E26] tabular-nums whitespace-nowrap">
                            {formatRupiah(unit.creditPrice)}
                          </td>
                          <td className="py-3.5 px-4 font-mono text-sm text-[#141416] dark:text-[#E4E4E7] tabular-nums whitespace-nowrap">
                            {formatRupiah(unit.cashPrice)}
                          </td>
                          <td className="py-3.5 px-4 text-xs whitespace-nowrap">
                            {renderStatusText(unit.status)}
                          </td>
                          <td className="py-3.5 px-5 text-right whitespace-nowrap">
                            <div className="inline-flex items-center gap-2">
                              <button
                                type="button"
                                onClick={() => onSelectUnitDetail(unit)}
                                className="px-3 py-1.5 text-xs font-medium text-[#141416] dark:text-white bg-[#F6F6F7] dark:bg-[#1D1E24] hover:bg-[#ECECEF] dark:hover:bg-[#272932] border border-[#E6E6EA] dark:border-white/10 rounded-full transition-colors cursor-pointer"
                              >
                                Detail
                              </button>
                              <button
                                type="button"
                                onClick={() => onSimulateCredit(unit.id)}
                                className="px-3 py-1.5 text-xs font-medium text-[#EE4E26] bg-[#EE4E26]/10 hover:bg-[#EE4E26]/20 rounded-full transition-colors cursor-pointer"
                              >
                                Kredit
                              </button>
                              <button
                                type="button"
                                onClick={() => onBookTestDrive(unit.id)}
                                className="px-3 py-1.5 text-xs font-medium text-white bg-[#141416] dark:bg-[#EE4E26] hover:bg-[#2C2D33] dark:hover:bg-[#D43E1A] rounded-full transition-colors cursor-pointer"
                              >
                                Test Drive
                              </button>
                            </div>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>
            )}
          </>
        )}
      </div>
    </section>
  );
}
