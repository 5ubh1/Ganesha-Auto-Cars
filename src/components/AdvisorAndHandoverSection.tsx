import { MapPin, MessageCircle } from 'lucide-react';
import { HandoverStory, SalesProfile } from '../types/showroom';
import { buildWhatsAppUrl } from '../utils/formatters';
import { ShowroomImage } from './ShowroomImage';

interface AdvisorAndHandoverSectionProps {
  profile: SalesProfile;
  handovers: HandoverStory[];
}

export function AdvisorAndHandoverSection({
  profile,
  handovers,
}: AdvisorAndHandoverSectionProps) {
  const waDirectUrl = buildWhatsAppUrl(
    profile.whatsappNumber,
    `Halo Mbak ${profile.salesName}, saya ingin konsultasi pembelian atau tukar tambah mobil di ${profile.dealerName}.`
  );

  const mapsSearchUrl = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(
    `${profile.dealerName} ${profile.showroomAddress}`
  )}`;

  const servicePillars = [
    {
      num: '01.',
      title: 'Transparansi Riwayat & Kondisi Unit',
      desc: 'Setiap calon pembeli bebas melakukan pengecekan fisik, uji jalan, serta verifikasi keaslian BPKB, faktur, dan catatan bengkel resmi sebelum transaksi.',
    },
    {
      num: '02.',
      title: 'Pendampingan Kredit & Tukar Tambah Jakarta',
      desc: 'Dibantu pengajuan kredit ke rekanan leasing tepercaya maupun penaksiran harga tukar tambah mobil lama Anda secara wajar dan cepat.',
    },
    {
      num: '03.',
      title: 'Layanan Antar Unit & Pengurusan Surat',
      desc: 'Mulai dari home test drive area Jabodetabek hingga serah terima kendaraan dan pengurusan balik nama STNK dilakukan tanpa merepotkan jadwal Anda.',
    },
  ];

  return (
    <>
      {/* Personal Saleswoman Profile Section */}
      <section
        id="profil-sales"
        className="py-16 sm:py-20 bg-[#141416] dark:bg-[#070709] text-white border-b border-white/10"
      >
        <div className="max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
            <div className="lg:col-span-5">
              <div className="aspect-[3/4] max-w-md mx-auto lg:mx-0 rounded-2xl overflow-hidden border border-white/15 bg-[#1D1E24]">
                <ShowroomImage
                  src={profile.portraitUrl}
                  alt={`Potret profesional ${profile.salesName}, ${profile.roleTitle} ${profile.dealerName}`}
                  className="w-full h-full object-cover object-top"
                  fallbackTitle={profile.salesName}
                  fallbackSubtitle={`${profile.roleTitle} · ${profile.dealerName}`}
                />
              </div>
            </div>

            <div className="lg:col-span-7 space-y-6">
              <div>
                <p className="text-xs font-medium tracking-wide text-[#FF8C6B]">
                  <span>{profile.roleTitle}</span>
                  <span className="mx-2" aria-hidden="true">·</span>
                  <span>{profile.dealerName} Jakarta</span>
                </p>
                <h2 className="mt-2 font-display text-3xl sm:text-4xl font-bold tracking-tight text-white text-balance">
                  Kenali {profile.salesName}
                </h2>
                <p className="mt-4 text-[15px] leading-relaxed text-white/80 tracking-[0.01em]">
                  {profile.bio}
                </p>
              </div>

              <div className="pt-4 border-t border-white/15 space-y-4">
                {servicePillars.map((pillar) => (
                  <div key={pillar.num} className="grid grid-cols-12 gap-3 items-baseline">
                    <span className="col-span-2 sm:col-span-1 font-mono text-sm font-semibold text-[#FF8C6B] tabular-nums">
                      {pillar.num}
                    </span>
                    <div className="col-span-10 sm:col-span-11">
                      <h3 className="text-sm font-semibold text-white">{pillar.title}</h3>
                      <p className="mt-1 text-xs sm:text-sm leading-relaxed text-white/70">
                        {pillar.desc}
                      </p>
                    </div>
                  </div>
                ))}
              </div>

              <div className="pt-4 border-t border-white/15 flex flex-wrap items-center gap-4">
                <a
                  href={waDirectUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 px-5 py-3 text-sm font-semibold text-white bg-[#EE4E26] hover:bg-[#D43E1A] rounded-full transition-colors whitespace-nowrap"
                >
                  <MessageCircle className="w-4 h-4" aria-hidden="true" />
                  <span>Hubungi {profile.salesName.split(' ')[0]} ({profile.whatsappNumber})</span>
                </a>

                <a
                  href={mapsSearchUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 px-5 py-3 text-sm font-medium text-white bg-white/5 hover:bg-white/10 border border-white/20 rounded-full transition-colors whitespace-nowrap"
                >
                  <MapPin className="w-4 h-4 text-[#FF8C6B]" aria-hidden="true" />
                  <span>Petunjuk Arah WTC Mangga Dua Lt. 5</span>
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Customer Handover Gallery & Testimonials */}
      <section
        id="serah-terima"
        className="py-14 sm:py-16 border-b border-[#E6E6EA] dark:border-white/10 bg-[#F6F6F7] dark:bg-[#0B0B0D] transition-colors duration-200"
      >
        <div className="max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
            <div>
              <p className="text-xs font-medium text-[#6B6D76] dark:text-[#9C9EA8]">
                Bukti Kepercayaan Pelanggan Jabodetabek
              </p>
              <h2 className="mt-2 font-display text-2xl sm:text-3xl font-bold tracking-tight text-[#141416] dark:text-white text-balance">
                Galeri Serah Terima & Testimoni
              </h2>
            </div>
            <p className="text-sm text-[#52545C] dark:text-[#A1A3AC] max-w-md">
              Momen serah terima kunci bersama pelanggan di showroom maupun pengantaran langsung ke kediaman di Jakarta.
            </p>
          </div>

          <div className="mt-8 grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
            <div className="lg:col-span-5 flex flex-col">
              <div className="relative flex-1 min-h-[300px] aspect-[4/3] lg:aspect-auto rounded-2xl overflow-hidden border border-[#E6E6EA] dark:border-white/10 bg-white dark:bg-[#14151A]">
                <ShowroomImage
                  src={profile.handoverImageUrl}
                  alt={`Momen serah terima unit bersama ${profile.salesName} di ${profile.dealerName}`}
                  className="w-full h-full object-cover"
                  fallbackTitle="Serah Terima Unit Ganesha Auto Cars"
                  fallbackSubtitle="Jakarta Utara & Sekitarnya"
                />
                <div
                  className="absolute inset-0 bg-gradient-to-t from-black/75 via-black/20 to-transparent pointer-events-none"
                  aria-hidden="true"
                />
                <div className="absolute bottom-0 left-0 right-0 p-5 text-white">
                  <p className="text-xs text-white/80">
                    Dokumentasi Serah Terima · {profile.dealerName}
                  </p>
                  <p className="mt-1 font-display text-lg font-semibold text-white">
                    Serah terima unit keluarga di Jakarta dengan pengecekan lengkap dan dokumen resmi.
                  </p>
                </div>
              </div>
            </div>

            <div className="lg:col-span-7 grid grid-cols-1 gap-4">
              {handovers.map((story) => (
                <article
                  key={story.id}
                  className="p-5 sm:p-6 rounded-2xl bg-white dark:bg-[#14151A] border border-[#E6E6EA] dark:border-white/10 flex flex-col justify-between"
                >
                  <div>
                    <div className="flex flex-wrap items-center justify-between gap-2 text-xs text-[#6B6D76] dark:text-[#9C9EA8]">
                      <span className="font-semibold text-[#EE4E26]">{story.carPurchased}</span>
                      <span>{story.handoverDate}</span>
                    </div>
                    <blockquote className="mt-3 text-sm leading-relaxed text-[#27282D] dark:text-[#E4E4E7]">
                      “{story.quote}”
                    </blockquote>
                  </div>

                  <div className="mt-4 pt-3 border-t border-[#E6E6EA] dark:border-white/10 flex flex-col sm:flex-row sm:items-center justify-between gap-2">
                    <div>
                      <p className="text-sm font-semibold text-[#141416] dark:text-white">
                        {story.customerName}
                      </p>
                      <p className="text-xs text-[#6B6D76] dark:text-[#9C9EA8]">
                        {story.customerRoleOrArea}
                      </p>
                    </div>
                    <p className="text-xs font-medium text-[#0F6E4B] dark:text-[#34D399]">
                      {story.outcome}
                    </p>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
