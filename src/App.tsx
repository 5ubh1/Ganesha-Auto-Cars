import { useEffect, useState } from 'react';
import { AdvisorAndHandoverSection } from './components/AdvisorAndHandoverSection';
import { CatalogSection } from './components/CatalogSection';
import { CreditAndBookingSection } from './components/CreditAndBookingSection';
import { EditDataDrawer } from './components/EditDataDrawer';
import { Footer } from './components/Footer';
import { HeroSection } from './components/HeroSection';
import { Navbar } from './components/Navbar';
import { UnitDetailModal } from './components/UnitDetailModal';
import { DEFAULT_SHOWROOM_DATA } from './data/defaultShowroomData';
import {
  CarUnit,
  SalesProfile,
  ShowroomStoreData,
  TestDriveBooking,
} from './types/showroom';

const SHOWROOM_STORAGE_KEY = 'ganesha_auto_cars_store_v1';
const BOOKINGS_STORAGE_KEY = 'ganesha_auto_cars_bookings_v1';
const THEME_STORAGE_KEY = 'ganesha_auto_cars_theme_v1';

function loadInitialStore(): ShowroomStoreData {
  try {
    const raw = localStorage.getItem(SHOWROOM_STORAGE_KEY);
    if (!raw) return DEFAULT_SHOWROOM_DATA;
    const parsed = JSON.parse(raw) as ShowroomStoreData;
    if (!parsed.profile || !Array.isArray(parsed.units) || parsed.units.length === 0) {
      return DEFAULT_SHOWROOM_DATA;
    }
    return parsed;
  } catch {
    return DEFAULT_SHOWROOM_DATA;
  }
}

function loadInitialBookings(): TestDriveBooking[] {
  try {
    const raw = localStorage.getItem(BOOKINGS_STORAGE_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}

function loadInitialTheme(): 'light' | 'dark' {
  try {
    const saved = localStorage.getItem(THEME_STORAGE_KEY);
    return saved === 'dark' ? 'dark' : 'light';
  } catch {
    return 'light';
  }
}

export default function App() {
  const [store, setStore] = useState<ShowroomStoreData>(loadInitialStore);
  const [bookings, setBookings] = useState<TestDriveBooking[]>(loadInitialBookings);
  const [themeMode, setThemeMode] = useState<'light' | 'dark'>(loadInitialTheme);
  const [selectedUnitId, setSelectedUnitId] = useState<string>(
    () => loadInitialStore().units[0]?.id ?? ''
  );
  const [detailModalUnit, setDetailModalUnit] = useState<CarUnit | null>(null);
  const [editorOpen, setEditorOpen] = useState(false);

  useEffect(() => {
    const root = document.documentElement;
    if (themeMode === 'dark') {
      root.classList.add('dark');
    } else {
      root.classList.remove('dark');
    }
    try {
      localStorage.setItem(THEME_STORAGE_KEY, themeMode);
    } catch {
      // Ignore storage errors
    }
  }, [themeMode]);

  useEffect(() => {
    try {
      localStorage.setItem(SHOWROOM_STORAGE_KEY, JSON.stringify(store));
    } catch {
      // Ignore storage quota errors
    }
  }, [store]);

  useEffect(() => {
    try {
      localStorage.setItem(BOOKINGS_STORAGE_KEY, JSON.stringify(bookings));
    } catch {
      // Ignore storage quota errors
    }
  }, [bookings]);

  const scrollToElement = (id: string) => {
    const target = document.getElementById(id);
    if (target) {
      target.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  const handleSimulateCredit = (unitId: string) => {
    setSelectedUnitId(unitId);
    scrollToElement('simulasi-kredit');
  };

  const handleBookTestDrive = (unitId?: string) => {
    if (unitId) {
      setSelectedUnitId(unitId);
    }
    scrollToElement('booking-test-drive');
  };

  const handleSaveProfile = (profile: SalesProfile) => {
    setStore((prev) => ({ ...prev, profile }));
  };

  const handleSaveUnits = (units: CarUnit[]) => {
    setStore((prev) => ({ ...prev, units }));
    if (units.length > 0 && !units.some((u) => u.id === selectedUnitId)) {
      setSelectedUnitId(units[0].id);
    }
  };

  const handleResetDefaults = () => {
    setStore(DEFAULT_SHOWROOM_DATA);
    setSelectedUnitId(DEFAULT_SHOWROOM_DATA.units[0]?.id ?? '');
  };

  const availableUnitsCount = store.units.filter((u) => u.status === 'Tersedia').length;

  return (
    <div className="min-h-screen flex flex-col bg-[#F6F6F7] dark:bg-[#0B0B0D] text-[#141416] dark:text-[#F4F4F5] transition-colors duration-200">
      <Navbar
        dealerName={store.profile.dealerName}
        onBookTestDriveClick={() => handleBookTestDrive()}
      />

      <main className="flex-1">
        <HeroSection
          profile={store.profile}
          units={store.units}
          availableCount={availableUnitsCount}
          themeMode={themeMode}
          onThemeChange={setThemeMode}
          onExploreCatalog={() => scrollToElement('katalog')}
          onSimulateCredit={handleSimulateCredit}
          onSelectUnitDetail={(unit) => setDetailModalUnit(unit)}
        />

        <CatalogSection
          units={store.units}
          onSelectUnitDetail={(unit) => setDetailModalUnit(unit)}
          onSimulateCredit={handleSimulateCredit}
          onBookTestDrive={(unitId) => handleBookTestDrive(unitId)}
        />

        <CreditAndBookingSection
          units={store.units}
          profile={store.profile}
          selectedUnitId={selectedUnitId}
          onSelectUnitId={setSelectedUnitId}
          bookings={bookings}
          onAddBooking={(booking) => setBookings((prev) => [booking, ...prev])}
          onClearBookings={() => setBookings([])}
        />

        <AdvisorAndHandoverSection
          profile={store.profile}
          handovers={store.handovers}
        />
      </main>

      <Footer
        profile={store.profile}
        onOpenEditor={() => setEditorOpen(true)}
      />

      <UnitDetailModal
        unit={detailModalUnit}
        profile={store.profile}
        onClose={() => setDetailModalUnit(null)}
        onSimulateCredit={handleSimulateCredit}
        onBookTestDrive={(unitId) => handleBookTestDrive(unitId)}
      />

      <EditDataDrawer
        isOpen={editorOpen}
        data={store}
        onClose={() => setEditorOpen(false)}
        onSaveProfile={handleSaveProfile}
        onSaveUnits={handleSaveUnits}
        onImportData={(imported) => {
          setStore(imported);
          setSelectedUnitId(imported.units[0]?.id ?? '');
        }}
        onResetDefaults={handleResetDefaults}
      />
    </div>
  );
}
