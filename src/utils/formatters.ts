export function formatRupiah(amount: number): string {
  return new Intl.NumberFormat('id-ID', {
    style: 'currency',
    currency: 'IDR',
    minimumFractionDigits: 0,
    maximumFractionDigits: 0,
  }).format(Math.round(amount));
}

export function formatKm(km: number): string {
  return `${new Intl.NumberFormat('id-ID').format(km)} km`;
}

export function normalizeIndonesianPhone(rawPhone: string): string {
  const digits = rawPhone.replace(/\D/g, '');
  if (!digits) return '';
  if (digits.startsWith('62')) return digits;
  if (digits.startsWith('0')) return `62${digits.slice(1)}`;
  return `62${digits}`;
}

export function buildWhatsAppUrl(rawPhone: string, message: string): string {
  const phone = normalizeIndonesianPhone(rawPhone);
  return `https://wa.me/${phone}?text=${encodeURIComponent(message)}`;
}

export interface CreditSimulationResult {
  carPrice: number;
  dpPercent: number;
  dpAmount: number;
  loanPrincipal: number;
  tenorMonths: number;
  annualFlatRate: number;
  monthlyInstallment: number;
  adminAndInsuranceEstimate: number;
  totalFirstPayment: number;
  totalInterest: number;
}

export function calculateCreditSimulation(
  carPrice: number,
  dpPercent: number,
  tenorMonths: number,
  annualFlatRate = 7.5
): CreditSimulationResult {
  const safePrice = Math.max(0, carPrice);
  const clampedDp = Math.min(70, Math.max(15, dpPercent));
  const tenorYears = tenorMonths / 12;

  const dpAmount = Math.round((safePrice * clampedDp) / 100);
  const loanPrincipal = Math.max(0, safePrice - dpAmount);
  const totalInterest = Math.round(loanPrincipal * (annualFlatRate / 100) * tenorYears);
  const monthlyInstallment = Math.round((loanPrincipal + totalInterest) / tenorMonths);

  // Estimasi biaya administrasi leasing, fidusia, dan asuransi tahun pertama (~2.8% dari OTR + Rp 3.5 jt)
  const adminAndInsuranceEstimate = Math.round(safePrice * 0.028 + 3_500_000);
  const totalFirstPayment = dpAmount + adminAndInsuranceEstimate + monthlyInstallment;

  return {
    carPrice: safePrice,
    dpPercent: clampedDp,
    dpAmount,
    loanPrincipal,
    tenorMonths,
    annualFlatRate,
    monthlyInstallment,
    adminAndInsuranceEstimate,
    totalFirstPayment,
    totalInterest,
  };
}
