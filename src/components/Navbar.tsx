import { useState } from 'react';
import { Menu, X } from 'lucide-react';

interface NavbarProps {
  dealerName: string;
  onBookTestDriveClick: () => void;
}

export function Navbar({ dealerName, onBookTestDriveClick }: NavbarProps) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const navItems = [
    { href: '#katalog', label: 'Katalog' },
    { href: '#simulasi-kredit', label: 'Simulasi Kredit' },
    { href: '#profil-sales', label: 'Profil Sales' },
    { href: '#serah-terima', label: 'Serah Terima' },
  ];

  const handleMobileAction = () => {
    setMobileMenuOpen(false);
    onBookTestDriveClick();
  };

  return (
    <header className="sticky top-0 z-40 bg-white/90 dark:bg-[#0E0F13]/90 backdrop-blur-md border-b border-[#E6E6EA] dark:border-white/10 transition-colors duration-200">
      <div className="max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between gap-8">
        {/* Zone 1: Single-element brand wordmark */}
        <a
          href="#beranda"
          className="font-display text-lg sm:text-xl font-bold tracking-tight text-[#141416] dark:text-white whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#EE4E26] rounded-sm"
        >
          {dealerName}
        </a>

        {/* Zone 2: 4 concise single-line navigation links */}
        <nav
          aria-label="Navigasi Utama"
          className="hidden md:flex items-center gap-7 text-sm font-medium text-[#52545C] dark:text-[#A1A3AC]"
        >
          {navItems.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="hover:text-[#141416] dark:hover:text-white transition-colors duration-150 whitespace-nowrap shrink-0 py-1 border-b-2 border-transparent hover:border-[#EE4E26] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#EE4E26] rounded-sm"
            >
              {item.label}
            </a>
          ))}
        </nav>

        {/* Zone 3: 1 primary CTA + mobile menu toggle */}
        <div className="flex items-center gap-3 shrink-0">
          <button
            type="button"
            onClick={onBookTestDriveClick}
            className="hidden sm:inline-flex items-center justify-center px-5 py-2 text-xs font-semibold text-white bg-[#EE4E26] hover:bg-[#D43E1A] rounded-full transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#141416] dark:focus-visible:ring-white"
          >
            Jadwalkan Test Drive
          </button>

          <button
            type="button"
            onClick={() => setMobileMenuOpen((prev) => !prev)}
            aria-label={mobileMenuOpen ? 'Tutup menu navigasi' : 'Buka menu navigasi'}
            aria-expanded={mobileMenuOpen}
            className="md:hidden inline-flex items-center justify-center w-11 h-11 text-[#141416] dark:text-white hover:bg-[#F2F2F5] dark:hover:bg-white/10 rounded-lg transition-colors cursor-pointer"
          >
            {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {mobileMenuOpen && (
        <div className="md:hidden border-t border-[#E6E6EA] dark:border-white/10 bg-white dark:bg-[#14151A] px-4 py-4 space-y-2">
          <nav className="flex flex-col space-y-1" aria-label="Navigasi Seluler">
            {navItems.map((item) => (
              <a
                key={item.href}
                href={item.href}
                onClick={() => setMobileMenuOpen(false)}
                className="px-3 py-2.5 text-sm font-medium text-[#27282D] dark:text-[#E4E4E7] hover:bg-[#F6F6F7] dark:hover:bg-white/10 rounded-lg whitespace-nowrap"
              >
                {item.label}
              </a>
            ))}
          </nav>
          <div className="pt-2 border-t border-[#E6E6EA] dark:border-white/10">
            <button
              type="button"
              onClick={handleMobileAction}
              className="w-full py-2.5 px-4 text-sm font-semibold text-white bg-[#EE4E26] hover:bg-[#D43E1A] rounded-full transition-colors whitespace-nowrap cursor-pointer"
            >
              Jadwalkan Test Drive
            </button>
          </div>
        </div>
      )}
    </header>
  );
}
