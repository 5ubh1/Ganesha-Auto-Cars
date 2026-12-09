import { useEffect } from 'react';
import { Calculator, CalendarCheck, Check, MessageCircle, X } from 'lucide-react';
import { CarUnit, SalesProfile } from '../types/showroom';
import { buildWhatsAppUrl, formatKm, formatRupiah } from '../utils/formatters';
import { ShowroomImage } from './ShowroomImage';

interface UnitDetailModalProps {
  unit: CarUnit | null;
  profile: SalesProfile;
  onClose: () => void;
  onSimulateCredit: (unitId: string) => void;
  onBookTestDrive: (unitId: string) => void;
}

export function UnitDetailModal({
  unit,
  profile,
  onClose,
  onSimulateCredit,
  onBookTestDrive,
}: UnitDetailModalProps) {
  useEffect(() => {
    if (!unit) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [unit, onClose]);

  if (!unit) return null;

  const waMessage = `Halo Mbak ${profile.salesName}, saya tertarik dengan unit ${unit.brand} ${unit.model} ${unit.variant} (${unit.year}) di ${profile.dealerName}. Apakah unit ini masih tersedia untuk dilihat di showroom?`;
  const waUrl = buildWhatsAppUrl(profile.whatsappNumber, waMessage);

  const specs = [
    { label: 'Tahun Perakitan', value: String(unit.year) },
    { label: 'Jarak Tempuh', value: formatKm(unit.mileageKm) },
    { label: 'Transmisi', value: unit.transmission },
    { label: 'Bahan Bakar', value: unit.fuel },
    { label: 'Warna Bodi', value: unit.color },
    { label: 'Area Pelat', value: unit.plateArea },
    { label: 'Pajak Berlaku', value: unit.taxValidUntil },
    { label: 'Status Unit', value: unit.status },
  ];

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 bg-black/60 backdrop-blur-[2px]"
      role="dialog"
      aria-modal="true"
      aria-labelledby="unit-detail-title"
      onClick={onClose}
    >
      <div
        className="w-full max-w-3xl max-h-[90vh] overflow-y-auto bg-white dark:bg-[#14151A] rounded-2xl border border-[#E6E6EA] dark:border-white/15 shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="sticky top-0 z-10 flex items-center justify-between px-6 py-4 bg-white/95 dark:bg-[#14151A]/95 backdrop-blur-sm border-b border-[#E6E6EA] dark:border-white/10">
          <div className="min-w-0 pr-4">
            <p className="text-xs text-[#6B6D76] dark:text-[#9C9EA8]">
              <span>{unit.brand}</span>
              <span className="mx-1.5" aria-hidden="true">·</span>
              <span>{unit.category}</span>
              <span className="mx-1.5" aria-hidden="true">·</span>
              <span>{unit.status}</span>
            </p>
            <h3
              id="unit-detail-title"
              className="font-display text-xl sm:text-2xl font-bold text-[#141416] dark:text-white truncate"
            >
              {unit.brand} {unit.model} {unit.variant}
            </h3>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Tutup detail unit"
            className="w-10 h-10 inline-flex items-center justify-center rounded-full text-[#52545C] dark:text-[#9C9EA8] hover:text-[#141416] dark:hover:text-white hover:bg-[#F6F6F7] dark:hover:bg-white/10 transition-colors shrink-0 cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="p-6 space-y-6">
          <div className="aspect-[4/3] w-full rounded-xl overflow-hidden border border-[#E6E6EA] dark:border-white/10 bg-[#F6F6F7] dark:bg-[#1D1E24]">
            <ShowroomImage
              src={unit.imageUrl}
              alt={`${unit.brand} ${unit.model} ${unit.variant} ${unit.year}`}
              className="w-full h-full object-cover"
              fallbackTitle={`${unit.brand} ${unit.model} (${unit.year})`}
              fallbackSubtitle={`${unit.variant} · ${unit.color}`}
            />
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 p-4 rounded-xl bg-[#F6F6F7] dark:bg-[#1B1C22] border border-[#E6E6EA] dark:border-white/10">
            <div>
              <p className="text-xs text-[#6B6D76] dark:text-[#9C9EA8]">Harga Kredit Khusus</p>
              <p className="font-mono text-xl font-bold text-[#EE4E26] tabular-nums mt-0.5">
                {formatRupiah(unit.creditPrice)}
              </p>
            </div>
            <div>
              <p className="text-xs text-[#6B6D76] dark:text-[#9C9EA8]">Harga Tunai (OTR Jakarta)</p>
              <p className="font-mono text-xl font-bold text-[#141416] dark:text-white tabular-nums mt-0.5">
                {formatRupiah(unit.cashPrice)}
              </p>
            </div>
          </div>

          <div>
            <h4 className="text-sm font-semibold text-[#141416] dark:text-white">
              Ringkasan Kondisi
            </h4>
            <p className="mt-1.5 text-sm leading-relaxed text-[#52545C] dark:text-[#A1A3AC]">
              {unit.summary}
            </p>
          </div>

          <div>
            <h4 className="text-sm font-semibold text-[#141416] dark:text-white mb-3">
              Spesifikasi & Legalitas
            </h4>
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-x-4 gap-y-3 border-t border-b border-[#E6E6EA] dark:border-white/10 py-4">
              {specs.map((spec) => (
                <div key={spec.label}>
                  <p className="text-xs text-[#6B6D76] dark:text-[#9C9EA8]">{spec.label}</p>
                  <p className="text-sm font-medium text-[#141416] dark:text-white mt-0.5 tabular-nums">
                    {spec.value}
                  </p>
                </div>
              ))}
            </div>
          </div>

          {unit.highlights.length > 0 && (
            <div>
              <h4 className="text-sm font-semibold text-[#141416] dark:text-white mb-2.5">
                Keunggulan Inspeksi 160 Titik
              </h4>
              <ul className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                {unit.highlights.map((item) => (
                  <li
                    key={item}
                    className="flex items-start gap-2 text-sm text-[#27282D] dark:text-[#E4E4E7]"
                  >
                    <Check
                      className="w-4 h-4 text-[#0F6E4B] dark:text-[#34D399] shrink-0 mt-0.5"
                      aria-hidden="true"
                    />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          )}

          <div className="pt-4 border-t border-[#E6E6EA] dark:border-white/10 flex flex-wrap items-center gap-3">
            <button
              type="button"
              onClick={() => {
                onClose();
                onSimulateCredit(unit.id);
              }}
              className="inline-flex items-center justify-center gap-2 px-5 py-2.5 text-sm font-semibold text-white bg-[#EE4E26] hover:bg-[#D43E1A] rounded-full transition-colors whitespace-nowrap cursor-pointer"
            >
              <Calculator className="w-4 h-4" aria-hidden="true" />
              <span>Simulasikan Cicilan</span>
            </button>

            <button
              type="button"
              onClick={() => {
                onClose();
                onBookTestDrive(unit.id);
              }}
              className="inline-flex items-center justify-center gap-2 px-5 py-2.5 text-sm font-semibold text-white bg-[#141416] dark:bg-white dark:text-[#141416] hover:bg-[#2C2D33] dark:hover:bg-[#E4E4E7] rounded-full transition-colors whitespace-nowrap cursor-pointer"
            >
              <CalendarCheck className="w-4 h-4" aria-hidden="true" />
              <span>Booking Test Drive</span>
            </button>

            <a
              href={waUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-2 px-4 py-2.5 text-sm font-semibold text-[#141416] dark:text-white bg-white dark:bg-[#1B1C22] hover:bg-[#F6F6F7] dark:hover:bg-[#272932] border border-[#DCDDE2] dark:border-white/15 rounded-full transition-colors whitespace-nowrap"
            >
              <MessageCircle className="w-4 h-4 text-[#0F6E4B] dark:text-[#34D399]" aria-hidden="true" />
              <span>Tanya Unit via WhatsApp</span>
            </a>
          </div>
        </div>
      </div>
    </div>
  );
}
