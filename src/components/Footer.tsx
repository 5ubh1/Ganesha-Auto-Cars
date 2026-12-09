import { Edit3, MapPin, MessageCircle } from 'lucide-react';
import { SalesProfile } from '../types/showroom';
import { buildWhatsAppUrl } from '../utils/formatters';

interface FooterProps {
  profile: SalesProfile;
  onOpenEditor: () => void;
}

export function Footer({ profile, onOpenEditor }: FooterProps) {
  const waUrl = buildWhatsAppUrl(
    profile.whatsappNumber,
    `Halo Mbak ${profile.salesName}, saya ingin bertanya mengenai unit tersedia di ${profile.dealerName}.`
  );

  return (
    <footer className="bg-[#141416] dark:bg-[#070709] text-white py-12">
      <div className="max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-8 pb-10 border-b border-white/15">
          <div className="md:col-span-5 space-y-3">
            <p className="font-display text-xl font-bold text-white">
              {profile.dealerName}
            </p>
            <p className="text-xs leading-relaxed text-white/70 max-w-sm">
              Showroom mobil bekas berkualitas dan layanan jual beli serta tukar tambah terpercaya di Jakarta Utara, didampingi oleh {profile.salesName} ({profile.roleTitle}).
            </p>
          </div>

          <div className="md:col-span-4 space-y-2 text-xs text-white/75">
            <p className="font-semibold text-white">Lokasi Showroom & Jam Buka</p>
            <p className="flex items-start gap-2">
              <MapPin className="w-4 h-4 text-[#FF8C6B] shrink-0 mt-0.5" aria-hidden="true" />
              <span>{profile.showroomAddress}</span>
            </p>
            <p className="pl-6 text-white/60">{profile.operatingHours}</p>
          </div>

          <div className="md:col-span-3 space-y-2.5 text-xs">
            <p className="font-semibold text-white">Kontak Langsung</p>
            <a
              href={waUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 text-[#FF8C6B] hover:underline"
            >
              <MessageCircle className="w-4 h-4" aria-hidden="true" />
              <span>WhatsApp {profile.whatsappNumber}</span>
            </a>
            <p className="text-white/70">Instagram: {profile.instagramHandle}</p>
            <p className="text-white/70">Email: {profile.email}</p>
          </div>
        </div>

        <div className="pt-6 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 text-xs text-white/60">
          <p>
            © {new Date().getFullYear()} {profile.dealerName} · {profile.salesName}. Seluruh harga OTR Jakarta dapat berubah sewaktu-waktu.
          </p>

          <button
            type="button"
            onClick={onOpenEditor}
            className="inline-flex items-center gap-1.5 px-3.5 py-1.5 text-xs font-medium text-white/90 hover:text-white bg-white/5 hover:bg-white/10 border border-white/15 rounded-full transition-colors whitespace-nowrap cursor-pointer"
          >
            <Edit3 className="w-3.5 h-3.5" aria-hidden="true" />
            <span>Mode Edit Profil & Stok</span>
          </button>
        </div>
      </div>
    </footer>
  );
}
