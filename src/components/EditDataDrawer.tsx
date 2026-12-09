import { ChangeEvent, FormEvent, useEffect, useState } from 'react';
import { Download, Plus, RotateCcw, Trash2, Upload, X } from 'lucide-react';
import {
  BodyCategory,
  CarUnit,
  SalesProfile,
  ShowroomStoreData,
  TransmissionType,
  UnitStatus,
} from '../types/showroom';
import { formatRupiah } from '../utils/formatters';

interface EditDataDrawerProps {
  isOpen: boolean;
  data: ShowroomStoreData;
  onClose: () => void;
  onSaveProfile: (profile: SalesProfile) => void;
  onSaveUnits: (units: CarUnit[]) => void;
  onImportData: (data: ShowroomStoreData) => void;
  onResetDefaults: () => void;
}

type EditorTab = 'profile' | 'units' | 'backup';

export function EditDataDrawer({
  isOpen,
  data,
  onClose,
  onSaveProfile,
  onSaveUnits,
  onImportData,
  onResetDefaults,
}: EditDataDrawerProps) {
  const [activeTab, setActiveTab] = useState<EditorTab>('profile');
  const [profileDraft, setProfileDraft] = useState<SalesProfile>(data.profile);
  const [unitsDraft, setUnitsDraft] = useState<CarUnit[]>(data.units);
  const [savedNotice, setSavedNotice] = useState('');
  const [importError, setImportError] = useState('');

  const [newBrand, setNewBrand] = useState('');
  const [newModel, setNewModel] = useState('');
  const [newVariant, setNewVariant] = useState('');
  const [newYear, setNewYear] = useState(2024);
  const [newCategory, setNewCategory] = useState<BodyCategory>('SUV');
  const [newTransmission, setNewTransmission] = useState<TransmissionType>('Otomatis');
  const [newKm, setNewKm] = useState(15000);
  const [newCreditPrice, setNewCreditPrice] = useState(320000000);
  const [newCashPrice, setNewCashPrice] = useState(332000000);

  useEffect(() => {
    if (isOpen) {
      setProfileDraft(data.profile);
      setUnitsDraft(data.units);
      setSavedNotice('');
      setImportError('');
    }
  }, [isOpen, data]);

  useEffect(() => {
    if (!isOpen) return;
    const handleEsc = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleEsc);
    return () => window.removeEventListener('keydown', handleEsc);
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const showSaved = (msg: string) => {
    setSavedNotice(msg);
    setTimeout(() => setSavedNotice(''), 2500);
  };

  const handleProfileSubmit = (e: FormEvent) => {
    e.preventDefault();
    onSaveProfile(profileDraft);
    showSaved('Profil sales & showroom berhasil diperbarui.');
  };

  const handleUnitFieldChange = <K extends keyof CarUnit>(
    unitId: string,
    field: K,
    value: CarUnit[K]
  ) => {
    setUnitsDraft((prev) =>
      prev.map((u) => (u.id === unitId ? { ...u, [field]: value } : u))
    );
  };

  const handleSaveUnitsClick = () => {
    onSaveUnits(unitsDraft);
    showSaved('Daftar harga dan status unit berhasil disimpan.');
  };

  const handleDeleteUnit = (unitId: string) => {
    if (unitsDraft.length <= 1) return;
    const updated = unitsDraft.filter((u) => u.id !== unitId);
    setUnitsDraft(updated);
    onSaveUnits(updated);
    showSaved('Unit dihapus dari katalog.');
  };

  const handleAddUnit = (e: FormEvent) => {
    e.preventDefault();
    if (!newBrand.trim() || !newModel.trim()) return;

    const added: CarUnit = {
      id: `unit-custom-${Date.now()}`,
      brand: newBrand.trim(),
      model: newModel.trim(),
      variant: newVariant.trim() || 'Standard',
      year: Number(newYear) || 2024,
      category: newCategory,
      transmission: newTransmission,
      mileageKm: Number(newKm) || 10000,
      fuel: 'Bensin',
      color: 'Metallic',
      cashPrice: Number(newCashPrice) || 300000000,
      creditPrice: Number(newCreditPrice) || 290000000,
      status: 'Tersedia',
      featured: false,
      plateArea: 'B Jakarta',
      taxValidUntil: '2027',
      highlights: [
        'Inspeksi 160 titik Ganesha Auto Cars',
        'Surat BPKB & STNK asli terverifikasi',
      ],
      summary: `Unit ${newBrand.trim()} ${newModel.trim()} kondisi terawat siap pakai di showroom Ganesha Auto Cars Jakarta.`,
    };

    const updated = [added, ...unitsDraft];
    setUnitsDraft(updated);
    onSaveUnits(updated);
    setNewBrand('');
    setNewModel('');
    setNewVariant('');
    showSaved('Unit baru berhasil ditambahkan ke daftar stok.');
  };

  const handleExportJson = () => {
    const blob = new Blob([JSON.stringify(data, null, 2)], {
      type: 'application/json',
    });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = 'ganesha-auto-cars-data.json';
    link.click();
    URL.revokeObjectURL(url);
  };

  const handleImportJson = (e: ChangeEvent<HTMLInputElement>) => {
    setImportError('');
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      try {
        const parsed = JSON.parse(String(reader.result)) as ShowroomStoreData;
        if (!parsed.profile || !Array.isArray(parsed.units) || !Array.isArray(parsed.handovers)) {
          setImportError('Format berkas JSON tidak sesuai struktur data showroom.');
          return;
        }
        onImportData(parsed);
        showSaved('Konfigurasi JSON berhasil dimuat.');
      } catch {
        setImportError('Gagal membaca berkas JSON. Pastikan file valid.');
      }
    };
    reader.readAsText(file);
  };

  const inputClass =
    'w-full px-3 py-2 text-sm bg-[#F6F6F7] dark:bg-[#1B1C22] border border-[#DCDDE2] dark:border-white/10 rounded-lg text-[#141416] dark:text-white focus:outline-none focus:ring-2 focus:ring-[#EE4E26]';

  return (
    <div
      className="fixed inset-0 z-50 flex justify-end bg-black/55 backdrop-blur-[2px]"
      role="dialog"
      aria-modal="true"
      aria-labelledby="editor-drawer-title"
      onClick={onClose}
    >
      <div
        className="w-full max-w-xl h-full bg-white dark:bg-[#14151A] border-l border-[#E6E6EA] dark:border-white/15 flex flex-col shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="px-6 py-4 border-b border-[#E6E6EA] dark:border-white/10 flex items-center justify-between">
          <div>
            <h2
              id="editor-drawer-title"
              className="font-display text-xl font-bold text-[#141416] dark:text-white"
            >
              Mode Edit Profil & Stok
            </h2>
            <p className="text-xs text-[#6B6D76] dark:text-[#9C9EA8] mt-0.5">
              Perubahan tersimpan otomatis di peramban ini dan dapat direset kapan saja.
            </p>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Tutup panel editor"
            className="w-10 h-10 inline-flex items-center justify-center rounded-full text-[#52545C] dark:text-[#9C9EA8] hover:bg-[#F6F6F7] dark:hover:bg-white/10 cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="px-6 pt-3 pb-3 border-b border-[#E6E6EA] dark:border-white/10 bg-[#F6F6F7] dark:bg-[#0E0F13] flex items-center gap-2">
          {(
            [
              { id: 'profile', label: 'Profil Sales & Showroom' },
              { id: 'units', label: `Stok Unit (${unitsDraft.length})` },
              { id: 'backup', label: 'Ekspor & Reset' },
            ] as const
          ).map((tab) => (
            <button
              key={tab.id}
              type="button"
              onClick={() => setActiveTab(tab.id)}
              className={`px-3 py-1.5 text-xs font-semibold rounded-full transition-colors whitespace-nowrap cursor-pointer ${
                activeTab === tab.id
                  ? 'bg-[#141416] text-white dark:bg-[#EE4E26] dark:text-white shadow-sm'
                  : 'text-[#52545C] dark:text-[#9C9EA8] hover:text-[#141416] dark:hover:text-white'
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>

        {savedNotice && (
          <div className="mx-6 mt-4 p-3 rounded-xl bg-[#F2F7F4] dark:bg-[#0F291E] border border-[#BFE0CC] dark:border-[#1E523C] text-xs font-semibold text-[#0F6E4B] dark:text-[#34D399]">
            {savedNotice}
          </div>
        )}

        <div className="flex-1 overflow-y-auto p-6">
          {activeTab === 'profile' && (
            <form onSubmit={handleProfileSubmit} className="space-y-4">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-semibold text-[#27282D] dark:text-[#E4E4E7] mb-1">
                    Nama Lengkap Sales
                  </label>
                  <input
                    type="text"
                    value={profileDraft.salesName}
                    onChange={(e) =>
                      setProfileDraft({ ...profileDraft, salesName: e.target.value })
                    }
                    className={inputClass}
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-[#27282D] dark:text-[#E4E4E7] mb-1">
                    Jabatan
                  </label>
                  <input
                    type="text"
                    value={profileDraft.roleTitle}
                    onChange={(e) =>
                      setProfileDraft({ ...profileDraft, roleTitle: e.target.value })
                    }
                    className={inputClass}
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-semibold text-[#27282D] dark:text-[#E4E4E7] mb-1">
                    Nomor WhatsApp (Contoh: 0812...)
                  </label>
                  <input
                    type="text"
                    value={profileDraft.whatsappNumber}
                    onChange={(e) =>
                      setProfileDraft({ ...profileDraft, whatsappNumber: e.target.value })
                    }
                    className={`${inputClass} font-mono`}
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-[#27282D] dark:text-[#E4E4E7] mb-1">
                    Instagram
                  </label>
                  <input
                    type="text"
                    value={profileDraft.instagramHandle}
                    onChange={(e) =>
                      setProfileDraft({ ...profileDraft, instagramHandle: e.target.value })
                    }
                    className={inputClass}
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-semibold text-[#27282D] dark:text-[#E4E4E7] mb-1">
                    Pengalaman (Tahun)
                  </label>
                  <input
                    type="number"
                    min={1}
                    value={profileDraft.experienceYears}
                    onChange={(e) =>
                      setProfileDraft({
                        ...profileDraft,
                        experienceYears: Number(e.target.value) || 1,
                      })
                    }
                    className={`${inputClass} font-mono`}
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-[#27282D] dark:text-[#E4E4E7] mb-1">
                    Jumlah Unit Terjual
                  </label>
                  <input
                    type="number"
                    min={1}
                    value={profileDraft.unitsSoldCount}
                    onChange={(e) =>
                      setProfileDraft({
                        ...profileDraft,
                        unitsSoldCount: Number(e.target.value) || 1,
                      })
                    }
                    className={`${inputClass} font-mono`}
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-semibold text-[#27282D] dark:text-[#E4E4E7] mb-1">
                  Alamat Showroom
                </label>
                <input
                  type="text"
                  value={profileDraft.showroomAddress}
                  onChange={(e) =>
                    setProfileDraft({ ...profileDraft, showroomAddress: e.target.value })
                  }
                  className={inputClass}
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-[#27282D] dark:text-[#E4E4E7] mb-1">
                  Biografi Singkat Sales
                </label>
                <textarea
                  rows={3}
                  value={profileDraft.bio}
                  onChange={(e) =>
                    setProfileDraft({ ...profileDraft, bio: e.target.value })
                  }
                  className={inputClass}
                />
              </div>

              <button
                type="submit"
                className="w-full py-2.5 px-4 text-sm font-semibold text-white bg-[#EE4E26] hover:bg-[#D43E1A] rounded-full transition-colors cursor-pointer"
              >
                Simpan Perubahan Profil
              </button>
            </form>
          )}

          {activeTab === 'units' && (
            <div className="space-y-6">
              <form
                onSubmit={handleAddUnit}
                className="p-4 rounded-xl bg-[#F6F6F7] dark:bg-[#1B1C22] border border-[#E6E6EA] dark:border-white/10 space-y-3"
              >
                <p className="text-xs font-semibold text-[#141416] dark:text-white">
                  Tambah Unit Baru ke Daftar Stok
                </p>
                <div className="grid grid-cols-2 gap-2.5">
                  <input
                    type="text"
                    required
                    placeholder="Merek (mis. Toyota)"
                    value={newBrand}
                    onChange={(e) => setNewBrand(e.target.value)}
                    className="px-3 py-2 text-xs bg-white dark:bg-[#14151A] border border-[#DCDDE2] dark:border-white/10 rounded-lg text-[#141416] dark:text-white"
                  />
                  <input
                    type="text"
                    required
                    placeholder="Model (mis. Raize)"
                    value={newModel}
                    onChange={(e) => setNewModel(e.target.value)}
                    className="px-3 py-2 text-xs bg-white dark:bg-[#14151A] border border-[#DCDDE2] dark:border-white/10 rounded-lg text-[#141416] dark:text-white"
                  />
                  <input
                    type="text"
                    placeholder="Varian (mis. 1.0T GR Sport)"
                    value={newVariant}
                    onChange={(e) => setNewVariant(e.target.value)}
                    className="px-3 py-2 text-xs bg-white dark:bg-[#14151A] border border-[#DCDDE2] dark:border-white/10 rounded-lg text-[#141416] dark:text-white"
                  />
                  <input
                    type="number"
                    placeholder="Tahun"
                    value={newYear}
                    onChange={(e) => setNewYear(Number(e.target.value))}
                    className="px-3 py-2 text-xs font-mono bg-white dark:bg-[#14151A] border border-[#DCDDE2] dark:border-white/10 rounded-lg text-[#141416] dark:text-white"
                  />
                  <select
                    value={newCategory}
                    onChange={(e) => setNewCategory(e.target.value as BodyCategory)}
                    className="px-3 py-2 text-xs bg-white dark:bg-[#14151A] border border-[#DCDDE2] dark:border-white/10 rounded-lg text-[#141416] dark:text-white"
                  >
                    <option value="SUV">SUV</option>
                    <option value="MPV">MPV</option>
                    <option value="Hatchback & Sedan">Hatchback & Sedan</option>
                  </select>
                  <select
                    value={newTransmission}
                    onChange={(e) => setNewTransmission(e.target.value as TransmissionType)}
                    className="px-3 py-2 text-xs bg-white dark:bg-[#14151A] border border-[#DCDDE2] dark:border-white/10 rounded-lg text-[#141416] dark:text-white"
                  >
                    <option value="Otomatis">Otomatis</option>
                    <option value="Manual">Manual</option>
                  </select>
                  <div>
                    <label className="block text-[10px] text-[#6B6D76] dark:text-[#9C9EA8] mb-0.5">
                      Harga Kredit (Rp)
                    </label>
                    <input
                      type="number"
                      value={newCreditPrice}
                      onChange={(e) => setNewCreditPrice(Number(e.target.value))}
                      className="w-full px-3 py-2 text-xs font-mono bg-white dark:bg-[#14151A] border border-[#DCDDE2] dark:border-white/10 rounded-lg text-[#141416] dark:text-white"
                    />
                  </div>
                  <div>
                    <label className="block text-[10px] text-[#6B6D76] dark:text-[#9C9EA8] mb-0.5">
                      Harga Tunai (Rp)
                    </label>
                    <input
                      type="number"
                      value={newCashPrice}
                      onChange={(e) => setNewCashPrice(Number(e.target.value))}
                      className="w-full px-3 py-2 text-xs font-mono bg-white dark:bg-[#14151A] border border-[#DCDDE2] dark:border-white/10 rounded-lg text-[#141416] dark:text-white"
                    />
                  </div>
                </div>
                <div className="flex items-center justify-between gap-2 pt-1">
                  <div className="flex items-center gap-2">
                    <label className="text-[11px] text-[#6B6D76] dark:text-[#9C9EA8]">
                      KM:
                    </label>
                    <input
                      type="number"
                      value={newKm}
                      onChange={(e) => setNewKm(Number(e.target.value))}
                      className="w-24 px-2 py-1 text-xs font-mono bg-white dark:bg-[#14151A] border border-[#DCDDE2] dark:border-white/10 rounded-md text-[#141416] dark:text-white"
                    />
                  </div>
                  <button
                    type="submit"
                    className="inline-flex items-center gap-1.5 px-4 py-2 text-xs font-semibold text-white bg-[#EE4E26] hover:bg-[#D43E1A] rounded-full cursor-pointer"
                  >
                    <Plus className="w-3.5 h-3.5" aria-hidden="true" />
                    <span>Tambah Unit</span>
                  </button>
                </div>
              </form>

              <div className="space-y-3">
                <div className="flex items-center justify-between">
                  <p className="text-xs font-semibold text-[#141416] dark:text-white">
                    Ubah Harga & Status Stok Saat Ini
                  </p>
                  <button
                    type="button"
                    onClick={handleSaveUnitsClick}
                    className="px-4 py-1.5 text-xs font-semibold text-white bg-[#141416] dark:bg-[#EE4E26] hover:bg-[#2C2D33] dark:hover:bg-[#D43E1A] rounded-full cursor-pointer"
                  >
                    Simpan Perubahan Stok
                  </button>
                </div>

                {unitsDraft.map((unit) => (
                  <div
                    key={unit.id}
                    className="p-3.5 rounded-xl border border-[#E6E6EA] dark:border-white/10 bg-white dark:bg-[#1B1C22] space-y-2.5"
                  >
                    <div className="flex items-start justify-between gap-2">
                      <div>
                        <p className="text-sm font-semibold text-[#141416] dark:text-white">
                          {unit.brand} {unit.model} ({unit.year})
                        </p>
                        <p className="text-xs text-[#6B6D76] dark:text-[#9C9EA8]">
                          {unit.variant}
                        </p>
                      </div>
                      {unitsDraft.length > 1 && (
                        <button
                          type="button"
                          onClick={() => handleDeleteUnit(unit.id)}
                          aria-label={`Hapus ${unit.brand} ${unit.model}`}
                          className="p-1.5 text-[#6B7280] hover:text-[#EE4E26] rounded-md cursor-pointer"
                        >
                          <Trash2 className="w-4 h-4" />
                        </button>
                      )}
                    </div>

                    <div className="grid grid-cols-3 gap-2">
                      <div>
                        <label className="block text-[10px] text-[#6B6D76] dark:text-[#9C9EA8] mb-0.5">
                          Kredit ({formatRupiah(unit.creditPrice)})
                        </label>
                        <input
                          type="number"
                          value={unit.creditPrice}
                          onChange={(e) =>
                            handleUnitFieldChange(
                              unit.id,
                              'creditPrice',
                              Number(e.target.value)
                            )
                          }
                          className="w-full px-2.5 py-1.5 text-xs font-mono bg-[#F6F6F7] dark:bg-[#14151A] border border-[#DCDDE2] dark:border-white/10 rounded-md text-[#141416] dark:text-white"
                        />
                      </div>
                      <div>
                        <label className="block text-[10px] text-[#6B6D76] dark:text-[#9C9EA8] mb-0.5">
                          Tunai ({formatRupiah(unit.cashPrice)})
                        </label>
                        <input
                          type="number"
                          value={unit.cashPrice}
                          onChange={(e) =>
                            handleUnitFieldChange(
                              unit.id,
                              'cashPrice',
                              Number(e.target.value)
                            )
                          }
                          className="w-full px-2.5 py-1.5 text-xs font-mono bg-[#F6F6F7] dark:bg-[#14151A] border border-[#DCDDE2] dark:border-white/10 rounded-md text-[#141416] dark:text-white"
                        />
                      </div>
                      <div>
                        <label className="block text-[10px] text-[#6B6D76] dark:text-[#9C9EA8] mb-0.5">
                          Status
                        </label>
                        <select
                          value={unit.status}
                          onChange={(e) =>
                            handleUnitFieldChange(
                              unit.id,
                              'status',
                              e.target.value as UnitStatus
                            )
                          }
                          className="w-full px-2 py-1.5 text-xs bg-[#F6F6F7] dark:bg-[#14151A] border border-[#DCDDE2] dark:border-white/10 rounded-md text-[#141416] dark:text-white"
                        >
                          <option value="Tersedia">Tersedia</option>
                          <option value="Booked">Booked</option>
                          <option value="Terjual">Terjual</option>
                        </select>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {activeTab === 'backup' && (
            <div className="space-y-5">
              <div className="p-4 rounded-xl bg-[#F6F6F7] dark:bg-[#1B1C22] border border-[#E6E6EA] dark:border-white/10 space-y-2.5">
                <p className="text-sm font-semibold text-[#141416] dark:text-white">
                  Ekspor & Impor Konfigurasi
                </p>
                <p className="text-xs leading-relaxed text-[#6B6D76] dark:text-[#9C9EA8]">
                  Simpan profil sales dan katalog mobil Anda ke dalam berkas JSON untuk dipindahkan ke perangkat lain.
                </p>
                <div className="flex flex-wrap gap-2.5 pt-1">
                  <button
                    type="button"
                    onClick={handleExportJson}
                    className="inline-flex items-center gap-1.5 px-4 py-2 text-xs font-semibold text-white bg-[#141416] dark:bg-[#EE4E26] hover:opacity-90 rounded-full cursor-pointer"
                  >
                    <Download className="w-3.5 h-3.5" aria-hidden="true" />
                    <span>Unduh Data JSON</span>
                  </button>

                  <label className="inline-flex items-center gap-1.5 px-4 py-2 text-xs font-semibold text-[#141416] dark:text-white bg-white dark:bg-[#14151A] hover:bg-[#ECECEF] dark:hover:bg-[#272932] border border-[#DCDDE2] dark:border-white/15 rounded-full cursor-pointer">
                    <Upload className="w-3.5 h-3.5" aria-hidden="true" />
                    <span>Impor Data JSON</span>
                    <input
                      type="file"
                      accept="application/json"
                      onChange={handleImportJson}
                      className="sr-only"
                    />
                  </label>
                </div>
                {importError && (
                  <p className="text-xs text-[#991B1B] dark:text-[#FCA5A5] font-medium">
                    {importError}
                  </p>
                )}
              </div>

              <div className="p-4 rounded-xl border border-[#FECACA] dark:border-[#7F1D1D] bg-[#FEF2F2]/70 dark:bg-[#450A0A]/40 space-y-2.5">
                <p className="text-sm font-semibold text-[#991B1B] dark:text-[#FCA5A5]">
                  Kembalikan Data Contoh Awal
                </p>
                <p className="text-xs text-[#7F1D1D] dark:text-[#FECACA]">
                  Menghapus semua perubahan lokal dan mengembalikan profil Nadia Kusuma serta 8 unit awal Ganesha Auto Cars.
                </p>
                <button
                  type="button"
                  onClick={() => {
                    onResetDefaults();
                    showSaved('Data dikembalikan ke pengaturan contoh awal.');
                  }}
                  className="inline-flex items-center gap-1.5 px-4 py-2 text-xs font-semibold text-white bg-[#991B1B] hover:bg-[#7F1D1D] rounded-full cursor-pointer"
                >
                  <RotateCcw className="w-3.5 h-3.5" aria-hidden="true" />
                  <span>Reset ke Data Awal</span>
                </button>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
