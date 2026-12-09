export type BodyCategory = 'SUV' | 'MPV' | 'Hatchback & Sedan';
export type TransmissionType = 'Otomatis' | 'Manual';
export type UnitStatus = 'Tersedia' | 'Booked' | 'Terjual';

export interface CarUnit {
  id: string;
  brand: string;
  model: string;
  variant: string;
  year: number;
  category: BodyCategory;
  transmission: TransmissionType;
  mileageKm: number;
  fuel: 'Bensin' | 'Hybrid' | 'Diesel';
  color: string;
  cashPrice: number;
  creditPrice: number;
  status: UnitStatus;
  featured: boolean;
  imageUrl?: string;
  plateArea: string;
  taxValidUntil: string;
  highlights: string[];
  summary: string;
}

export interface SalesProfile {
  salesName: string;
  roleTitle: string;
  dealerName: string;
  experienceYears: number;
  unitsSoldCount: number;
  whatsappNumber: string;
  instagramHandle: string;
  email: string;
  showroomAddress: string;
  operatingHours: string;
  heroHeadline: string;
  heroSubtitle: string;
  bio: string;
  portraitUrl: string;
  heroImageUrl: string;
  handoverImageUrl: string;
}

export interface HandoverStory {
  id: string;
  customerName: string;
  customerRoleOrArea: string;
  carPurchased: string;
  handoverDate: string;
  quote: string;
  outcome: string;
}

export interface TestDriveBooking {
  id: string;
  customerName: string;
  customerPhone: string;
  unitId: string;
  unitLabel: string;
  serviceType: 'Showroom WTC Mangga Dua' | 'Home Test Drive Jakarta';
  preferredDate: string;
  timeSlot: string;
  notes: string;
  createdAt: string;
  whatsappMessage: string;
}

export interface ShowroomStoreData {
  profile: SalesProfile;
  units: CarUnit[];
  handovers: HandoverStory[];
}
