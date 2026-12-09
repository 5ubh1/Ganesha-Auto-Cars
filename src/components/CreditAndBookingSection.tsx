import { FormEvent, useEffect, useMemo, useState } from 'react';
import { CalendarCheck, Check, Copy, MessageCircle, Trash2 } from 'lucide-react';
import { CarUnit, SalesProfile, TestDriveBooking } from '../types/showroom';
import {
  buildWhatsAppUrl,
  calculateCreditSimulation,
  formatRupiah,
} from '../utils/formatters';

interface CreditAndBookingSectionProps {
  units: CarUnit[];
  profile: SalesProfile;
  selectedUnitId: string;
  onSelectUnitId: (unitId: string) => void;
  bookings: TestDriveBooking[];
  onAddBooking: (booking: TestDriveBooking) => void;
  onClearBookings: () => void;
}

const TENOR_OPTIONS = [12, 24, 36, 48, 60];
const DP_PRESETS = [20, 25, 30, 40];
const TIME_SLOTS = [
  'Pagi (10.00 – 12.00 WIB)',
  'Siang (13.00 – 15.00 WIB)',
  'Sore (15.30 – 17.30 WIB)',
];

export function CreditAndBookingSection({
  units,
  profile,
  selectedUnitId,
  onSelectUnitId,
  bookings,
  onAddBooking,
  onClearBookings,
}: CreditAndBookingSectionProps) {
  const activeUnit = useMemo(
    () => units.find((u) => u.id === selectedUnitId) ?? units[0],
    [units, selectedUnitId]
  );

  const [dpPercent, setDpPercent] = useState(25);
  const [tenorMonths, setTenorMonths] = useState(48);
  const [annualRate, setAnnualRate] = useState(7.5);

  const simulation = useMemo(() => {
    const basePrice = activeUnit ? activeUnit.creditPrice : 300_000_000;
    return calculateCreditSimulation(basePrice, dpPercent, tenorMonths, annualRate);
  }, [activeUnit, dpPercent, tenorMonths, annualRate]);

  const simulationWaUrl = useMemo(() => {
    if (!activeUnit) return '#';
    const message = [
      `Halo Mbak ${profile.salesName}, saya sudah menghitung simulasi kredit di website ${profile.dealerName}:`,
      `- Unit: ${activeUnit.brand} ${activeUnit.model} ${activeUnit.variant} (${activeUnit.year})`,
      `- Harga Kredit: ${formatRupiah(activeUnit.creditPrice)}`,
      `- DP Murni (${dpPercent}%): ${formatRupiah(simulation.dpAmount)}`,
      `- Tenor: ${tenorMonths} Bulan`,
      `- Estimasi Angsuran: ${formatRupiah(simulation.monthlyInstallment)} / bulan`,
      `- Estimasi TDP: ${formatRupiah(simulation.totalFirstPayment)}`,
      `Mohon dibantu rincian hitungan resmi dari leasing ya, Mbak.`,
    ].join('\n');
    return buildWhatsAppUrl(profile.whatsappNumber, message);
  }, [activeUnit, profile, dpPercent, tenorMonths, simulation]);

  const [customerName, setCustomerName] = useState('');
  const [customerPhone, setCustomerPhone] = useState('');
  const [bookingUnitId, setBookingUnitId] = useState(activeUnit?.id ?? '');
  const [serviceType, setServiceType] = useState<TestDriveBooking['serviceType']>(
    'Showroom WTC Mangga Dua'
  );
  const [preferredDate, setPreferredDate] = useState(() => {
    const tomorrow = new Date(Date.now() + 86_400_000);
    return tomorrow.toISOString().split('T')[0];
  });
  const [timeSlot, setTimeSlot] = useState(TIME_SLOTS[0]);
  const [notes, setNotes] = useState('');
  const [formError, setFormError] = useState('');
  const [latestBooking, setLatestBooking] = useState<TestDriveBooking | null>(null);
  const [copiedId, setCopiedId] = useState<string | null>(null);

  useEffect(() => {
    if (selectedUnitId && units.some((u) => u.id === selectedUnitId)) {
      setBookingUnitId(selectedUnitId);
    }
  }, [selectedUnitId, units]);

  const handleBookingSubmit = (e: FormEvent) => {
    e.preventDefault();
    setFormError('');

    const trimmedName = customerName.trim();
    const cleanedPhone = customerPhone.replace(/\D/g, '');
    if (trimmedName.length < 2) {
      setFormError('Mohon masukkan nama lengkap Anda.');
      return;
    }
    if (cleanedPhone.length < 9) {
      setFormError('Mohon masukkan nomor WhatsApp aktif yang valid (contoh: 0812...).');
      return;
    }
    if (!preferredDate) {
      setFormError('Mohon pilih tanggal kunjungan atau test drive.');
      return;
    }

    const chosenUnit = units.find((u) => u.id === bookingUnitId) ?? activeUnit;
    const unitLabel = chosenUnit
      ? `${chosenUnit.brand} ${chosenUnit.model} ${chosenUnit.variant} (${chosenUnit.year})`
      : 'Konsultasi Pilihan Unit';

    const whatsappMessage = [
      `Halo Mbak ${profile.salesName}, saya ingin menjadwalkan test drive di ${profile.dealerName}:`,
      `- Nama: ${trimmedName}`,
      `- No. WhatsApp: ${customerPhone.trim()}`,
      `- Unit Minat: ${unitLabel}`,
      `- Lokasi: ${serviceType}`,
      `- Jadwal: ${preferredDate}, ${timeSlot}`,
      notes.trim() ? `- Catatan: ${notes.trim()}` : '',
    ]
      .filter(Boolean)
      .join('\n');

    const newBooking: TestDriveBooking = {
      id: `TD-${Date.now().toString().slice(-6)}`,
      customerName: trimmedName,
      customerPhone: customerPhone.trim(),
      unitId: chosenUnit?.id ?? '',
      unitLabel,
      serviceType,
      preferredDate,
      timeSlot,
      notes: notes.trim(),
      createdAt: new Date().toISOString(),
      whatsappMessage,
    };

    onAddBooking(newBooking);
    setLatestBooking(newBooking);
    setCustomerName('');
    setCustomerPhone('');
    setNotes('');
  };

  const handleCopyMessage = async (booking: TestDriveBooking) => {
    try {
      await navigator.clipboard.writeText(booking.whatsappMessage);
      setCopiedId(booking.id);
      setTimeout(() => setCopiedId(null), 2000);
    } catch {
      // Clipboard blocked in some restricted contexts
    }
  };

  return (
    <section
      id="simulasi-kredit"
      className="py-14 sm:py-16 border-b border-[#E6E6EA] dark:border-white/10 bg-white dark:bg-[#0E0F13] transition-colors duration-200"
    >
      <div className="max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl">
          <p className="text-xs font-medium text-[#6B6D76] dark:text-[#9C9EA8]">
            Perencanaan Pembelian & Jadwal Kunjungan
          </p>
          <h2 className="mt-2 font-display text-2xl sm:text-3xl font-bold tracking-tight text-[#141416] dark:text-white text-balance">
            Simulasi Kredit & Booking Test Drive
          </h2>
          <p className="mt-2.5 text-sm text-[#52545C] dark:text-[#A1A3AC]">
            Atur besaran uang muka dan tenor sesuai kenyamanan anggaran Anda, lalu jadwalkan pengecekan unit atau home test drive di Jakarta.
          </p>
        </div>

        <div className="mt-8 grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Left Column: Credit Simulator */}
          <div className="lg:col-span-6 bg-[#F6F6F7] dark:bg-[#14151A] border border-[#E6E6EA] dark:border-white/10 rounded-2xl p-6 sm:p-7">
            <div className="pb-5 border-b border-[#E6E6EA] dark:border-white/10">
              <h3 className="font-display text-xl font-bold text-[#141416] dark:text-white">
                Kalkulator Simulasi Cicilan
              </h3>
              <p className="text-xs text-[#6B6D76] dark:text-[#9C9EA8] mt-1">
                Estimasi pembiayaan rekanan leasing resmi (BCA Finance, MTF, Adira)
              </p>
            </div>

            <div className="mt-5 space-y-5">
              <div>
                <label
                  htmlFor="sim-unit-select"
                  className="block text-xs font-semibold text-[#27282D] dark:text-[#E4E4E7] mb-1.5"
                >
                  Pilih Unit Mobil
                </label>
                <select
                  id="sim-unit-select"
                  value={activeUnit?.id ?? ''}
                  onChange={(e) => onSelectUnitId(e.target.value)}
                  className="w-full px-3.5 py-2.5 text-sm bg-white dark:bg-[#1B1C22] border border-[#DCDDE2] dark:border-white/10 rounded-xl text-[#141416] dark:text-white focus:outline-none focus:ring-2 focus:ring-[#EE4E26] cursor-pointer"
                >
                  {units.map((unit) => (
                    <option key={unit.id} value={unit.id}>
                      {unit.brand} {unit.model} {unit.variant} ({unit.year}) —{' '}
                      {formatRupiah(unit.creditPrice)}
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <div className="flex items-center justify-between mb-2">
                  <label
                    htmlFor="sim-dp-range"
                    className="text-xs font-semibold text-[#27282D] dark:text-[#E4E4E7]"
                  >
                    Uang Muka (DP Murni)
                  </label>
                  <span className="font-mono text-sm font-bold text-[#EE4E26] tabular-nums">
                    {dpPercent}% ({formatRupiah(simulation.dpAmount)})
                  </span>
                </div>
                <input
                  id="sim-dp-range"
                  type="range"
                  min={20}
                  max={50}
                  step={5}
                  value={dpPercent}
                  onChange={(e) => setDpPercent(Number(e.target.value))}
                  className="w-full accent-[#EE4E26] cursor-pointer"
                />
                <div className="mt-2 grid grid-cols-4 gap-2">
                  {DP_PRESETS.map((preset) => (
                    <button
                      key={preset}
                      type="button"
                      onClick={() => setDpPercent(preset)}
                      className={`py-1.5 text-xs font-mono font-medium rounded-full border transition-colors cursor-pointer ${
                        dpPercent === preset
                          ? 'bg-[#141416] text-white border-[#141416] dark:bg-white dark:text-[#141416] dark:border-white'
                          : 'bg-white dark:bg-[#1B1C22] text-[#52545C] dark:text-[#9C9EA8] border-[#E6E6EA] dark:border-white/10 hover:text-[#141416] dark:hover:text-white'
                      }`}
                    >
                      DP {preset}%
                    </button>
                  ))}
                </div>
              </div>

              <div>
                <p className="text-xs font-semibold text-[#27282D] dark:text-[#E4E4E7] mb-2">
                  Pilihan Tenor Pembiayaan
                </p>
                <div className="grid grid-cols-5 gap-2">
                  {TENOR_OPTIONS.map((months) => (
                    <button
                      key={months}
                      type="button"
                      onClick={() => setTenorMonths(months)}
                      className={`py-2 px-1 text-xs font-semibold rounded-full border transition-colors whitespace-nowrap cursor-pointer ${
                        tenorMonths === months
                          ? 'bg-[#EE4E26] text-white border-[#EE4E26]'
                          : 'bg-white dark:bg-[#1B1C22] text-[#52545C] dark:text-[#9C9EA8] border-[#E6E6EA] dark:border-white/10 hover:text-[#141416] dark:hover:text-white'
                      }`}
                    >
                      {months / 12} Thn
                    </button>
                  ))}
                </div>
              </div>

              <div className="flex items-center justify-between gap-4 pt-1">
                <label
                  htmlFor="sim-rate-select"
                  className="text-xs text-[#6B6D76] dark:text-[#9C9EA8]"
                >
                  Asumsi Suku Bunga Flat / Tahun
                </label>
                <select
                  id="sim-rate-select"
                  value={annualRate}
                  onChange={(e) => setAnnualRate(Number(e.target.value))}
                  className="px-2.5 py-1.5 text-xs font-mono bg-white dark:bg-[#1B1C22] border border-[#E6E6EA] dark:border-white/10 rounded-lg text-[#141416] dark:text-white focus:outline-none focus:ring-2 focus:ring-[#EE4E26] cursor-pointer"
                >
                  <option value={6.5}>6.5% (Program Khusus)</option>
                  <option value={7.5}>7.5% (Standar 1–4 Thn)</option>
                  <option value={8.5}>8.5% (Tenor Panjang)</option>
                  <option value={9.5}>9.5% (Unit Usia 5+ Thn)</option>
                </select>
              </div>

              {/* Calculation Result */}
              <div className="p-5 rounded-2xl bg-[#141416] dark:bg-[#0B0B0D] text-white border border-white/10 space-y-4">
                <div className="flex flex-col sm:flex-row sm:items-baseline justify-between gap-1 pb-4 border-b border-white/15">
                  <span className="text-xs text-white/75">
                    Estimasi Angsuran per Bulan ({tenorMonths}x)
                  </span>
                  <span className="font-mono text-2xl font-bold text-[#FF8C6B] tabular-nums">
                    {formatRupiah(simulation.monthlyInstallment)}
                  </span>
                </div>

                <div className="grid grid-cols-2 gap-4 text-xs">
                  <div>
                    <p className="text-white/65">Estimasi Total DP (TDP)</p>
                    <p className="font-mono text-sm font-semibold text-white tabular-nums mt-0.5">
                      {formatRupiah(simulation.totalFirstPayment)}
                    </p>
                  </div>
                  <div>
                    <p className="text-white/65">Pokok Pembiayaan</p>
                    <p className="font-mono text-sm font-semibold text-white tabular-nums mt-0.5">
                      {formatRupiah(simulation.loanPrincipal)}
                    </p>
                  </div>
                  <div>
                    <p className="text-white/65">Estimasi Admin & Asuransi</p>
                    <p className="font-mono text-sm text-white/90 tabular-nums mt-0.5">
                      {formatRupiah(simulation.adminAndInsuranceEstimate)}
                    </p>
                  </div>
                  <div>
                    <p className="text-white/65">Harga Kredit Unit</p>
                    <p className="font-mono text-sm text-white/90 tabular-nums mt-0.5">
                      {formatRupiah(simulation.carPrice)}
                    </p>
                  </div>
                </div>
              </div>

              <p className="text-[11px] leading-relaxed text-[#6B6D76] dark:text-[#9C9EA8]">
                Catatan: Angka di atas adalah estimasi simulasi awal. Nilai TDP final menyesuaikan wilayah asuransi TLO/All-Risk dan promo leasing bulan berjalan.
              </p>

              <a
                href={simulationWaUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full inline-flex items-center justify-center gap-2 px-5 py-3 text-sm font-semibold text-white bg-[#0F6E4B] hover:bg-[#0B563B] rounded-full transition-colors whitespace-nowrap"
              >
                <MessageCircle className="w-4 h-4" aria-hidden="true" />
                <span>Kirim Hitungan Simulasi ke WhatsApp {profile.salesName.split(' ')[0]}</span>
              </a>
            </div>
          </div>

          {/* Right Column: Test Drive Booking Form */}
          <div
            id="booking-test-drive"
            className="lg:col-span-6 bg-[#F6F6F7] dark:bg-[#14151A] border border-[#E6E6EA] dark:border-white/10 rounded-2xl p-6 sm:p-7"
          >
            <div className="pb-5 border-b border-[#E6E6EA] dark:border-white/10">
              <h3 className="font-display text-xl font-bold text-[#141416] dark:text-white">
                Formulir Jadwal Test Drive
              </h3>
              <p className="text-xs text-[#6B6D76] dark:text-[#9C9EA8] mt-1">
                Kunjungi showroom di WTC Mangga Dua Lt. 5 atau ajukan layanan bawa unit ke rumah/kantor Anda di Jakarta.
              </p>
            </div>

            <form onSubmit={handleBookingSubmit} className="mt-5 space-y-4" noValidate>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label
                    htmlFor="td-name"
                    className="block text-xs font-semibold text-[#27282D] dark:text-[#E4E4E7] mb-1.5"
                  >
                    Nama Lengkap
                  </label>
                  <input
                    id="td-name"
                    type="text"
                    required
                    value={customerName}
                    onChange={(e) => setCustomerName(e.target.value)}
                    placeholder="Contoh: Ibu Dewi Anggraini"
                    className="w-full px-3.5 py-2.5 text-sm bg-white dark:bg-[#1B1C22] border border-[#DCDDE2] dark:border-white/10 rounded-xl text-[#141416] dark:text-white placeholder:text-[#8A909A] focus:outline-none focus:ring-2 focus:ring-[#EE4E26]"
                  />
                </div>

                <div>
                  <label
                    htmlFor="td-phone"
                    className="block text-xs font-semibold text-[#27282D] dark:text-[#E4E4E7] mb-1.5"
                  >
                    Nomor WhatsApp Aktif
                  </label>
                  <input
                    id="td-phone"
                    type="tel"
                    required
                    value={customerPhone}
                    onChange={(e) => setCustomerPhone(e.target.value)}
                    placeholder="0812xxxxxxxx"
                    className="w-full px-3.5 py-2.5 text-sm bg-white dark:bg-[#1B1C22] border border-[#DCDDE2] dark:border-white/10 rounded-xl text-[#141416] dark:text-white placeholder:text-[#8A909A] focus:outline-none focus:ring-2 focus:ring-[#EE4E26]"
                  />
                </div>
              </div>

              <div>
                <label
                  htmlFor="td-unit"
                  className="block text-xs font-semibold text-[#27282D] dark:text-[#E4E4E7] mb-1.5"
                >
                  Unit yang Ingin Dicoba
                </label>
                <select
                  id="td-unit"
                  value={bookingUnitId}
                  onChange={(e) => setBookingUnitId(e.target.value)}
                  className="w-full px-3.5 py-2.5 text-sm bg-white dark:bg-[#1B1C22] border border-[#DCDDE2] dark:border-white/10 rounded-xl text-[#141416] dark:text-white focus:outline-none focus:ring-2 focus:ring-[#EE4E26] cursor-pointer"
                >
                  {units.map((unit) => (
                    <option key={unit.id} value={unit.id}>
                      {unit.brand} {unit.model} {unit.variant} ({unit.year})
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <p className="block text-xs font-semibold text-[#27282D] dark:text-[#E4E4E7] mb-1.5">
                  Lokasi Test Drive
                </p>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                  {(
                    [
                      'Showroom WTC Mangga Dua',
                      'Home Test Drive Jakarta',
                    ] as const
                  ).map((option) => (
                    <button
                      key={option}
                      type="button"
                      onClick={() => setServiceType(option)}
                      className={`py-2.5 px-3 text-xs font-semibold rounded-xl border text-left transition-colors cursor-pointer ${
                        serviceType === option
                          ? 'bg-[#141416] text-white border-[#141416] dark:bg-white dark:text-[#141416] dark:border-white'
                          : 'bg-white dark:bg-[#1B1C22] text-[#52545C] dark:text-[#9C9EA8] border-[#E6E6EA] dark:border-white/10 hover:text-[#141416] dark:hover:text-white'
                      }`}
                    >
                      {option}
                    </button>
                  ))}
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label
                    htmlFor="td-date"
                    className="block text-xs font-semibold text-[#27282D] dark:text-[#E4E4E7] mb-1.5"
                  >
                    Tanggal Pilihan
                  </label>
                  <input
                    id="td-date"
                    type="date"
                    required
                    value={preferredDate}
                    onChange={(e) => setPreferredDate(e.target.value)}
                    className="w-full px-3.5 py-2.5 text-sm bg-white dark:bg-[#1B1C22] border border-[#DCDDE2] dark:border-white/10 rounded-xl text-[#141416] dark:text-white focus:outline-none focus:ring-2 focus:ring-[#EE4E26]"
                  />
                </div>

                <div>
                  <label
                    htmlFor="td-slot"
                    className="block text-xs font-semibold text-[#27282D] dark:text-[#E4E4E7] mb-1.5"
                  >
                    Sesi Waktu
                  </label>
                  <select
                    id="td-slot"
                    value={timeSlot}
                    onChange={(e) => setTimeSlot(e.target.value)}
                    className="w-full px-3.5 py-2.5 text-sm bg-white dark:bg-[#1B1C22] border border-[#DCDDE2] dark:border-white/10 rounded-xl text-[#141416] dark:text-white focus:outline-none focus:ring-2 focus:ring-[#EE4E26] cursor-pointer"
                  >
                    {TIME_SLOTS.map((slot) => (
                      <option key={slot} value={slot}>
                        {slot}
                      </option>
                    ))}
                  </select>
                </div>
              </div>

              <div>
                <label
                  htmlFor="td-notes"
                  className="block text-xs font-semibold text-[#27282D] dark:text-[#E4E4E7] mb-1.5"
                >
                  Catatan Tambahan (Opsional)
                </label>
                <textarea
                  id="td-notes"
                  rows={2}
                  value={notes}
                  onChange={(e) => setNotes(e.target.value)}
                  placeholder="Misal: Alamat di Kemang untuk home test drive, atau sekalian estimasi tukar tambah Honda Jazz 2019."
                  className="w-full px-3.5 py-2 text-sm bg-white dark:bg-[#1B1C22] border border-[#DCDDE2] dark:border-white/10 rounded-xl text-[#141416] dark:text-white placeholder:text-[#8A909A] focus:outline-none focus:ring-2 focus:ring-[#EE4E26]"
                />
              </div>

              {formError && (
                <div
                  role="alert"
                  className="p-3 rounded-xl bg-[#FEF2F2] dark:bg-[#450A0A]/50 border border-[#FECACA] dark:border-[#991B1B] text-xs font-medium text-[#991B1B] dark:text-[#FCA5A5]"
                >
                  {formError}
                </div>
              )}

              <button
                type="submit"
                className="w-full inline-flex items-center justify-center gap-2 px-5 py-3 text-sm font-semibold text-white bg-[#EE4E26] hover:bg-[#D43E1A] rounded-full transition-colors whitespace-nowrap cursor-pointer"
              >
                <CalendarCheck className="w-4 h-4" aria-hidden="true" />
                <span>Simpan Jadwal & Siapkan Pesan WhatsApp</span>
              </button>
            </form>

            {latestBooking && (
              <div className="mt-6 p-4 rounded-xl bg-[#F2F7F4] dark:bg-[#0F291E] border border-[#BFE0CC] dark:border-[#1E523C] space-y-3">
                <div>
                  <p className="text-xs font-semibold text-[#0F6E4B] dark:text-[#34D399]">
                    Jadwal Test Drive Tercatat · Kode {latestBooking.id}
                  </p>
                  <p className="text-sm font-semibold text-[#141416] dark:text-white mt-0.5">
                    {latestBooking.unitLabel}
                  </p>
                  <p className="text-xs text-[#52545C] dark:text-[#C5C7D0] mt-0.5">
                    {latestBooking.serviceType} · {latestBooking.preferredDate} ·{' '}
                    {latestBooking.timeSlot}
                  </p>
                </div>

                <div className="p-3 rounded-lg bg-white dark:bg-[#0B1F17] border border-[#DCE8E0] dark:border-[#1E523C] text-xs text-[#27282D] dark:text-[#E4E4E7] whitespace-pre-line">
                  {latestBooking.whatsappMessage}
                </div>

                <div className="flex flex-wrap items-center gap-2.5">
                  <a
                    href={buildWhatsAppUrl(
                      profile.whatsappNumber,
                      latestBooking.whatsappMessage
                    )}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 px-4 py-2 text-xs font-semibold text-white bg-[#0F6E4B] hover:bg-[#0B563B] rounded-full transition-colors whitespace-nowrap"
                  >
                    <MessageCircle className="w-3.5 h-3.5" aria-hidden="true" />
                    <span>Kirim via WhatsApp Sekarang</span>
                  </a>

                  <button
                    type="button"
                    onClick={() => handleCopyMessage(latestBooking)}
                    className="inline-flex items-center gap-1.5 px-3.5 py-2 text-xs font-semibold text-[#141416] dark:text-white bg-white dark:bg-[#1B1C22] hover:bg-[#F6F6F7] dark:hover:bg-[#272932] border border-[#DCDDE2] dark:border-white/15 rounded-full transition-colors whitespace-nowrap cursor-pointer"
                  >
                    {copiedId === latestBooking.id ? (
                      <>
                        <Check className="w-3.5 h-3.5 text-[#0F6E4B] dark:text-[#34D399]" aria-hidden="true" />
                        <span>Tersalin</span>
                      </>
                    ) : (
                      <>
                        <Copy className="w-3.5 h-3.5" aria-hidden="true" />
                        <span>Salin Teks Pesan</span>
                      </>
                    )}
                  </button>
                </div>
              </div>
            )}

            {bookings.length > 0 && (
              <div className="mt-6 pt-5 border-t border-[#E6E6EA] dark:border-white/10">
                <div className="flex items-center justify-between mb-2.5">
                  <p className="text-xs font-semibold text-[#27282D] dark:text-[#E4E4E7]">
                    Riwayat Pengajuan di Perangkat Ini ({bookings.length})
                  </p>
                  <button
                    type="button"
                    onClick={onClearBookings}
                    className="inline-flex items-center gap-1 text-[11px] font-medium text-[#6B7280] dark:text-[#9C9EA8] hover:text-[#991B1B] dark:hover:text-[#FCA5A5] transition-colors cursor-pointer"
                  >
                    <Trash2 className="w-3 h-3" aria-hidden="true" />
                    <span>Hapus Riwayat</span>
                  </button>
                </div>
                <div className="space-y-2 max-h-40 overflow-y-auto pr-1">
                  {bookings.slice(0, 4).map((b) => (
                    <div
                      key={b.id}
                      className="flex items-center justify-between gap-3 p-2.5 rounded-xl bg-white dark:bg-[#1B1C22] border border-[#E6E6EA] dark:border-white/10 text-xs"
                    >
                      <div className="min-w-0">
                        <p className="font-medium text-[#141416] dark:text-white truncate">
                          {b.unitLabel}
                        </p>
                        <p className="text-[11px] text-[#6B6D76] dark:text-[#9C9EA8] truncate">
                          {b.customerName} · {b.preferredDate} · {b.serviceType}
                        </p>
                      </div>
                      <a
                        href={buildWhatsAppUrl(profile.whatsappNumber, b.whatsappMessage)}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-[11px] font-semibold text-[#0F6E4B] dark:text-[#34D399] hover:underline shrink-0"
                      >
                        Kirim WA
                      </a>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
