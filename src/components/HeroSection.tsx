import { useMemo, useState } from 'react';
import {
  ArrowUpRight,
  Instagram,
  Mail,
  MapPin,
  MessageCircle,
  Moon,
  Plus,
  Sun,
} from 'lucide-react';
import { CarUnit, SalesProfile } from '../types/showroom';
import { buildWhatsAppUrl, formatKm, formatRupiah } from '../utils/formatters';
import { ShowroomImage } from './ShowroomImage';

interface HeroSectionProps {
  profile: SalesProfile;
  units: CarUnit[];
  availableCount: number;
  themeMode: 'light' | 'dark';
  onThemeChange: (mode: 'light' | 'dark') => void;
  onExploreCatalog: () => void;
  onSimulateCredit: (unitId: string) => void;
  onSelectUnitDetail: (unit: CarUnit) => void;
}

export function HeroSection({
  profile,
  units,
  availableCount,
  themeMode,
  onThemeChange,
  onExploreCatalog,
  onSimulateCredit,
  onSelectUnitDetail,
}: HeroSectionProps) {
  const featuredVehicles = useMemo(() => {
    const withPhotos = units.filter((u) => Boolean(u.imageUrl));
    return withPhotos.length > 0 ? withPhotos.slice(0, 3) : units.slice(0, 3);
  }, [units]);

  const [activeIndex, setActiveIndex] = useState(0);
  const safeIndex = activeIndex < featuredVehicles.length ? activeIndex : 0;
  const activeUnit = featuredVehicles[safeIndex] ?? units[0];

  const directWaUrl = buildWhatsAppUrl(
    profile.whatsappNumber,
    `Halo Mbak ${profile.salesName}, saya mengunjungi website ${profile.dealerName} dan ingin berkonsultasi mengenai unit ${
      activeUnit ? `${activeUnit.brand} ${activeUnit.model}` : 'mobil'
    }.`
  );

  const mapsSearchUrl = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(
    `${profile.dealerName} ${profile.showroomAddress}`
  )}`;

  const instagramUrl = `https://instagram.com/${profile.instagramHandle.replace(/^@/, '')}`;

  const trustMetrics = [
    {
      value: `${profile.unitsSoldCount}+ Unit`,
      label: 'Serah terima sukses di Jabodetabek',
    },
    {
      value: '160 Titik',
      label: 'Inspeksi mesin, rangka & bebas banjir',
    },
    {
      value: '1 – 5 Tahun',
      label: 'Tenor leasing resmi dengan DP transparan',
    },
    {
      value: 'WTC Mangga Dua',
      label: 'Lantai 5 No. 582, Jakarta Utara',
    },
  ];

  return (
    <section
      id="beranda"
      className="relative overflow-hidden bg-gradient-to-b from-white via-[#FAFAFB] to-[#F3F3F5] dark:from-[#121317] dark:via-[#0D0E11] dark:to-[#090A0C] border-b border-[#E6E6EA] dark:border-white/10 transition-colors duration-200"
    >
      {/* Subtle Studio Spotlight Glow */}
      <div
        className="pointer-events-none absolute inset-x-0 top-12 mx-auto h-[420px] max-w-4xl rounded-full bg-[radial-gradient(circle,rgba(238,78,38,0.06)_0%,rgba(255,255,255,0)_70%)] dark:bg-[radial-gradient(circle,rgba(255,255,255,0.07)_0%,rgba(11,11,13,0)_70%)]"
        aria-hidden="true"
      />

      <div className="relative max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-8 pt-8 pb-10 sm:pt-12 sm:pb-14">
        {/* Top Row of Studio Hero */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8 items-start">
          {/* Left: Bold Headline with Coral Highlight */}
          <div className="lg:col-span-5">
            <p className="text-xs font-medium text-[#6B6D76] dark:text-[#9C9EA8] mb-2.5">
              <span>{profile.dealerName}</span>
              <span className="mx-2" aria-hidden="true">·</span>
              <span>WTC Mangga Dua Lt. 5, Jakarta</span>
            </p>
            <h1
              className="font-display font-bold tracking-tight text-[#141416] dark:text-white text-balance leading-[1.08]"
              style={{ fontSize: 'clamp(2.25rem, 3.8vw, 3.35rem)' }}
            >
              Temukan Mobil{' '}
              <span className="text-[#EE4E26]">Berkualitas</span> Yang Terpercaya
            </h1>
          </div>

          {/* Middle: Circular Orange Arrow Button + Value Proposition */}
          <div className="lg:col-span-4 flex items-start gap-4 lg:pt-6">
            <button
              type="button"
              onClick={onExploreCatalog}
              aria-label="Jelajahi katalog unit tersedia"
              className="w-12 h-12 rounded-full bg-[#EE4E26] hover:bg-[#D43E1A] text-white flex items-center justify-center shrink-0 shadow-sm transition-transform duration-150 hover:scale-105 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#141416] dark:focus-visible:ring-white"
            >
              <ArrowUpRight className="w-5 h-5" aria-hidden="true" />
            </button>
            <p className="text-xs sm:text-sm leading-relaxed text-[#52545C] dark:text-[#A1A3AC]">
              Unit pilihan siap pakai di Jakarta dengan inspeksi 160 titik, harga jujur, serta pendampingan kredit & tukar tambah oleh {profile.salesName}.
            </p>
          </div>

          {/* Right: Circular Callout Metric Node */}
          <div className="hidden lg:flex lg:col-span-3 justify-end pt-2">
            {activeUnit && (
              <div className="relative flex flex-col items-center justify-center w-32 h-32 rounded-full bg-white/90 dark:bg-[#191A20]/90 border border-[#E6E6EA] dark:border-white/10 shadow-sm text-center p-3">
                <span className="font-mono text-lg font-bold text-[#141416] dark:text-white tabular-nums">
                  {formatKm(activeUnit.mileageKm)}
                </span>
                <span className="text-[11px] text-[#6B6D76] dark:text-[#9C9EA8] mt-0.5">
                  Odometer Asli
                </span>
              </div>
            )}
          </div>
        </div>

        {/* Middle Row: Left Contact Rail + Centerpiece Vehicle + Bottom Callouts */}
        <div className="mt-6 lg:mt-4 grid grid-cols-1 lg:grid-cols-12 gap-6 items-center">
          {/* Left Vertical Contact/Social Rail */}
          <div className="lg:col-span-1 flex lg:flex-col items-center justify-start gap-3 order-2 lg:order-1">
            <a
              href={directWaUrl}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={`Chat WhatsApp ${profile.salesName}`}
              title={`Chat WhatsApp ${profile.salesName}`}
              className="w-10 h-10 rounded-full bg-[#141416] dark:bg-[#EE4E26] text-white hover:opacity-90 flex items-center justify-center transition-transform duration-150 hover:-translate-y-0.5"
            >
              <MessageCircle className="w-4 h-4" aria-hidden="true" />
            </a>
            <a
              href={instagramUrl}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={`Instagram ${profile.instagramHandle}`}
              title={`Instagram ${profile.instagramHandle}`}
              className="w-10 h-10 rounded-full bg-white dark:bg-[#191A20] text-[#141416] dark:text-white border border-[#E6E6EA] dark:border-white/15 hover:border-[#EE4E26] flex items-center justify-center transition-colors"
            >
              <Instagram className="w-4 h-4" aria-hidden="true" />
            </a>
            <a
              href={mapsSearchUrl}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Lokasi Showroom WTC Mangga Dua"
              title="Lokasi Showroom WTC Mangga Dua"
              className="w-10 h-10 rounded-full bg-white dark:bg-[#191A20] text-[#141416] dark:text-white border border-[#E6E6EA] dark:border-white/15 hover:border-[#EE4E26] flex items-center justify-center transition-colors"
            >
              <MapPin className="w-4 h-4" aria-hidden="true" />
            </a>
            <a
              href={`mailto:${profile.email}`}
              aria-label={`Email ${profile.email}`}
              title={`Email ${profile.email}`}
              className="w-10 h-10 rounded-full bg-white dark:bg-[#191A20] text-[#141416] dark:text-white border border-[#E6E6EA] dark:border-white/15 hover:border-[#EE4E26] flex items-center justify-center transition-colors"
            >
              <Mail className="w-4 h-4" aria-hidden="true" />
            </a>
          </div>

          {/* Centerpiece Vehicle Studio Showcase */}
          <div className="lg:col-span-8 order-1 lg:order-2">
            {activeUnit && (
              <div className="relative mx-auto max-w-2xl">
                <div
                  onClick={() => onSelectUnitDetail(activeUnit)}
                  role="button"
                  tabIndex={0}
                  onKeyDown={(e) => {
                    if (e.key === 'Enter' || e.key === ' ') {
                      e.preventDefault();
                      onSelectUnitDetail(activeUnit);
                    }
                  }}
                  aria-label={`Lihat detail ${activeUnit.brand} ${activeUnit.model}`}
                  className="group relative aspect-[16/10] w-full rounded-2xl overflow-hidden border border-[#E6E6EA] dark:border-white/15 bg-[#EFEFEF] dark:bg-[#18191E] shadow-lg cursor-pointer"
                >
                  <ShowroomImage
                    src={activeUnit.imageUrl ?? profile.heroImageUrl}
                    alt={`${activeUnit.brand} ${activeUnit.model} ${activeUnit.variant}`}
                    className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-[1.02]"
                    fallbackTitle={`${activeUnit.brand} ${activeUnit.model}`}
                    fallbackSubtitle={`${activeUnit.year} · ${activeUnit.variant}`}
                  />
                  <div
                    className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/75 via-black/15 to-transparent"
                    aria-hidden="true"
                  />
                  <div className="absolute bottom-0 left-0 right-0 p-5 sm:p-6 flex flex-col sm:flex-row sm:items-end justify-between gap-3 text-white">
                    <div>
                      <p className="text-xs text-white/80">
                        <span>{activeUnit.year}</span>
                        <span className="mx-1.5" aria-hidden="true">·</span>
                        <span>{activeUnit.transmission}</span>
                        <span className="mx-1.5" aria-hidden="true">·</span>
                        <span>{activeUnit.fuel}</span>
                      </p>
                      <p className="font-display text-xl sm:text-2xl font-bold tracking-tight mt-0.5">
                        {activeUnit.brand} {activeUnit.model}
                      </p>
                      <p className="text-xs text-white/80">{activeUnit.variant}</p>
                    </div>
                    <div className="sm:text-right">
                      <p className="text-[11px] text-white/75">Harga Kredit Khusus</p>
                      <p className="font-mono text-lg sm:text-xl font-bold text-[#FF8C6B] tabular-nums">
                        {formatRupiah(activeUnit.creditPrice)}
                      </p>
                    </div>
                  </div>
                </div>

                {/* Secondary Circular Spec Callout below center car (matching mockup) */}
                <div className="hidden sm:flex items-center justify-center mt-4 gap-6 text-xs text-[#52545C] dark:text-[#A1A3AC]">
                  <span>
                    Pelat <strong className="text-[#141416] dark:text-white font-semibold">{activeUnit.plateArea}</strong>
                  </span>
                  <span aria-hidden="true">·</span>
                  <span>
                    Pajak s/d <strong className="text-[#141416] dark:text-white font-semibold">{activeUnit.taxValidUntil}</strong>
                  </span>
                  <span aria-hidden="true">·</span>
                  <button
                    type="button"
                    onClick={() => onSimulateCredit(activeUnit.id)}
                    className="font-semibold text-[#EE4E26] hover:underline cursor-pointer"
                  >
                    Hitung Cicilan Unit Ini
                  </button>
                </div>
              </div>
            )}
          </div>

          {/* Right: Advisor Preview Card + Dot Switcher (matching bottom-right of mockups) */}
          <div className="lg:col-span-3 order-3 flex items-center justify-between lg:justify-end gap-3">
            <div className="w-full max-w-[260px] p-3.5 rounded-2xl bg-white dark:bg-[#18191F] border border-[#E6E6EA] dark:border-white/10 shadow-sm">
              <div className="flex items-start gap-3">
                <div className="w-16 h-20 rounded-xl overflow-hidden bg-[#ECECEF] dark:bg-[#23252D] shrink-0 border border-[#E6E6EA] dark:border-white/10">
                  <ShowroomImage
                    src={profile.portraitUrl}
                    alt={`Potret ${profile.salesName}, ${profile.roleTitle}`}
                    className="w-full h-full object-cover object-top"
                    fallbackTitle={profile.salesName}
                  />
                </div>
                <div className="min-w-0 flex-1">
                  <div className="flex items-start justify-between gap-1">
                    <p className="text-xs font-bold text-[#141416] dark:text-white truncate">
                      {profile.salesName}
                    </p>
                    <a
                      href={directWaUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={`Chat ${profile.salesName}`}
                      className="w-7 h-7 rounded-full bg-[#EE4E26] hover:bg-[#D43E1A] text-white flex items-center justify-center shrink-0 transition-colors"
                    >
                      <Plus className="w-3.5 h-3.5" aria-hidden="true" />
                    </a>
                  </div>
                  <p className="text-[11px] text-[#6B6D76] dark:text-[#9C9EA8] mt-0.5">
                    {profile.roleTitle}
                  </p>
                  <p className="text-[11px] leading-snug text-[#52545C] dark:text-[#C5C7D0] mt-2">
                    Siap bantu cek unit & ajukan kredit DP ringan di Jakarta.
                  </p>
                </div>
              </div>
            </div>

            {/* Interactive Featured Unit Selector Dots */}
            {featuredVehicles.length > 1 && (
              <div
                className="flex flex-col gap-2 py-2"
                role="group"
                aria-label="Pilih unit sorotan hero"
              >
                {featuredVehicles.map((u, idx) => {
                  const isActive = idx === safeIndex;
                  return (
                    <button
                      key={u.id}
                      type="button"
                      onClick={() => setActiveIndex(idx)}
                      aria-label={`Tampilkan ${u.brand} ${u.model}`}
                      aria-pressed={isActive}
                      className={`w-2.5 h-2.5 rounded-full transition-all cursor-pointer ${
                        isActive
                          ? 'bg-[#EE4E26] scale-125'
                          : 'bg-[#D0D1D7] dark:bg-white/25 hover:bg-[#9C9EA8]'
                      }`}
                    />
                  );
                })}
              </div>
            )}
          </div>
        </div>

        {/* Bottom Bar of Hero: Brand Selector Tabs + Light/Dark Design Toggle */}
        <div className="mt-8 pt-6 border-t border-[#E6E6EA] dark:border-white/10 flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div className="flex flex-wrap items-center gap-2.5">
            {featuredVehicles.map((unit, idx) => {
              const active = idx === safeIndex;
              return (
                <button
                  key={unit.id}
                  type="button"
                  onClick={() => setActiveIndex(idx)}
                  className={`px-4 py-2 text-xs font-semibold rounded-full border transition-colors whitespace-nowrap cursor-pointer ${
                    active
                      ? 'bg-[#141416] text-white border-[#141416] dark:bg-white dark:text-[#141416] dark:border-white'
                      : 'bg-white text-[#52545C] border-[#DCDDE2] hover:border-[#141416] hover:text-[#141416] dark:bg-transparent dark:text-[#A1A3AC] dark:border-white/20 dark:hover:border-white dark:hover:text-white'
                  }`}
                >
                  {unit.brand} {unit.model.split(' ')[0]}
                </button>
              );
            })}
            <button
              type="button"
              onClick={onExploreCatalog}
              className="px-4 py-2 text-xs font-semibold rounded-full border border-[#EE4E26]/40 text-[#EE4E26] hover:bg-[#EE4E26] hover:text-white transition-colors whitespace-nowrap cursor-pointer"
            >
              Semua Stok ({availableCount})
            </button>
          </div>

          {/* Theme Switcher: Lets user switch between Design 1 (Light Studio) & Design 2 (Dark Obsidian) */}
          <div
            className="inline-flex items-center gap-1 p-1 rounded-full bg-[#ECECEF] dark:bg-[#191A20] border border-[#E0E1E6] dark:border-white/10 self-start md:self-auto"
            role="group"
            aria-label="Pilihan tema tampilan"
          >
            <button
              type="button"
              onClick={() => onThemeChange('light')}
              aria-pressed={themeMode === 'light'}
              className={`inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-semibold rounded-full transition-colors whitespace-nowrap cursor-pointer ${
                themeMode === 'light'
                  ? 'bg-white text-[#141416] shadow-sm'
                  : 'text-[#6B6D76] dark:text-[#9C9EA8] hover:text-[#141416] dark:hover:text-white'
              }`}
            >
              <Sun className="w-3.5 h-3.5" aria-hidden="true" />
              <span>Studio Terang</span>
            </button>
            <button
              type="button"
              onClick={() => onThemeChange('dark')}
              aria-pressed={themeMode === 'dark'}
              className={`inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-semibold rounded-full transition-colors whitespace-nowrap cursor-pointer ${
                themeMode === 'dark'
                  ? 'bg-[#EE4E26] text-white shadow-sm'
                  : 'text-[#6B6D76] dark:text-[#9C9EA8] hover:text-[#141416] dark:hover:text-white'
              }`}
            >
              <Moon className="w-3.5 h-3.5" aria-hidden="true" />
              <span>Obsidian Gelap</span>
            </button>
          </div>
        </div>

        {/* Full-Width 4-Column Trust Strip Below Hero */}
        <div className="mt-8 pt-7 border-t border-[#E6E6EA] dark:border-white/10 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {trustMetrics.map((item) => (
            <div key={item.value} className="space-y-1">
              <p className="font-mono text-lg font-bold text-[#141416] dark:text-white tabular-nums">
                {item.value}
              </p>
              <p className="text-xs leading-relaxed text-[#6B6D76] dark:text-[#9C9EA8]">
                {item.label}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
