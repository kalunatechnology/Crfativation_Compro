"use client";

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useRef,
  useState,
  FormEvent,
  ReactNode,
} from "react";
import { SERVICE_CARDS } from "@/data/servicesCards";

interface ContactModalContextValue {
  isOpen: boolean;
  openModal: () => void;
  closeModal: () => void;
}

const ContactModalContext = createContext<ContactModalContextValue>({
  isOpen: false,
  openModal: () => {},
  closeModal: () => {},
});

export function useContactModal() {
  return useContext(ContactModalContext);
}

export function ContactModalProvider({ children }: { children: ReactNode }) {
  const [isOpen, setIsOpen] = useState(false);

  const openModal = useCallback(() => setIsOpen(true), []);
  const closeModal = useCallback(() => setIsOpen(false), []);

  useEffect(() => {
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setIsOpen(false);
      }
    };
    if (isOpen) {
      window.addEventListener("keydown", handleKeyDown);
      document.body.style.overflow = "hidden";
    }
    return () => {
      window.removeEventListener("keydown", handleKeyDown);
      document.body.style.overflow = "";
    };
  }, [isOpen]);

  // Global listener jika ada bagian lain yang ingin memicu pembukaan popup
  useEffect(() => {
    const handleOpenEvent = () => setIsOpen(true);
    window.addEventListener("craftivation:open-contact-modal", handleOpenEvent);
    return () => {
      window.removeEventListener("craftivation:open-contact-modal", handleOpenEvent);
    };
  }, []);

  return (
    <ContactModalContext.Provider value={{ isOpen, openModal, closeModal }}>
      {children}
      <ContactModal isOpen={isOpen} onClose={closeModal} />
    </ContactModalContext.Provider>
  );
}

const BASE_KEBUTUHAN_OPTIONS = [
  "Booth",
  ...SERVICE_CARDS.map((card) => card.title),
  "Exhibition Stand",
  "Stage & Backdrop",
  "Pop-Up Store / Kiosk",
  "Brand Activation",
  "Lainnya",
];

const KATEGORI_OPTIONS = [
  "Desain",
  "Fabrikasi",
  "Konsultasi",
  "3D Visual",
  "Instalasi",
  "Dekorasi",
  "Properti Brand",
  "Interior Fit-Out",
  "Lighting & AV",
  "Maintenance",
];

const LOKASI_SUGGESTIONS = [
  "ICE BSD, Tangerang",
  "JCC Senayan, Jakarta",
  "JIExpo Kemayoran, Jakarta",
  "Jakarta Selatan",
  "Jakarta Pusat",
  "Bandung",
  "Surabaya",
  "Bali",
];

function ContactModal({
  isOpen,
  onClose,
}: {
  isOpen: boolean;
  onClose: () => void;
}) {
  const [dynamicServices, setDynamicServices] = useState<string[]>([]);

  const [nama, setNama] = useState("");
  const [email, setEmail] = useState("");
  const [kebutuhan, setKebutuhan] = useState("Booth");
  const [kebutuhanLainnya, setKebutuhanLainnya] = useState("");
  const [panjang, setPanjang] = useState("120");
  const [lebar, setLebar] = useState("120");
  const [tinggi, setTinggi] = useState("120");
  const [kategori, setKategori] = useState<string[]>([
    "Desain",
    "Fabrikasi",
    "Konsultasi",
  ]);
  const [isCategoryMenuOpen, setIsCategoryMenuOpen] = useState(false);
  const [customCategory, setCustomCategory] = useState("");
  const [lokasi, setLokasi] = useState("");
  const [area, setArea] = useState<"Indoor" | "Outdoor">("Indoor");
  const [waktu, setWaktu] = useState("");
  const [tanggal, setTanggal] = useState("");
  const [catatan, setCatatan] = useState("");

  const [isSubmitting, setIsSubmitting] = useState(false);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);
  const [isSuccess, setIsSuccess] = useState(false);

  const categoryMenuRef = useRef<HTMLDivElement>(null);

  // Ambil daftar layanan aktif dari API agar pilihan Kebutuhan semi-dinamis
  useEffect(() => {
    if (!isOpen) return;
    let active = true;
    fetch("/api/services")
      .then((res) => (res.ok ? res.json() : null))
      .then((json) => {
        if (!active || !json?.data || !Array.isArray(json.data)) return;
        const names = json.data
          .map((item: { name?: unknown }) =>
            typeof item?.name === "string" ? item.name.trim() : ""
          )
          .filter(Boolean);
        setDynamicServices(names);
      })
      .catch(() => {
        // Fallback ke daftar bawaan jika API belum tersedia
      });
    return () => {
      active = false;
    };
  }, [isOpen]);

  const kebutuhanOptions = useMemo(() => {
    const merged = [...BASE_KEBUTUHAN_OPTIONS];
    for (const name of dynamicServices) {
      if (!merged.some((opt) => opt.toLowerCase() === name.toLowerCase())) {
        const lainnyaIdx = merged.indexOf("Lainnya");
        if (lainnyaIdx >= 0) {
          merged.splice(lainnyaIdx, 0, name);
        } else {
          merged.push(name);
        }
      }
    }
    return Array.from(new Set(merged));
  }, [dynamicServices]);

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (
        categoryMenuRef.current &&
        !categoryMenuRef.current.contains(event.target as Node)
      ) {
        setIsCategoryMenuOpen(false);
      }
    };
    if (isCategoryMenuOpen) {
      document.addEventListener("mousedown", handleClickOutside);
    }
    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
    };
  }, [isCategoryMenuOpen]);

  const resetForm = () => {
    setNama("");
    setEmail("");
    setKebutuhan("Booth");
    setKebutuhanLainnya("");
    setPanjang("120");
    setLebar("120");
    setTinggi("120");
    setKategori(["Desain", "Fabrikasi", "Konsultasi"]);
    setCustomCategory("");
    setLokasi("");
    setArea("Indoor");
    setWaktu("");
    setTanggal("");
    setCatatan("");
    setErrorMessage(null);
    setIsSuccess(false);
  };

  const handleClose = () => {
    setIsCategoryMenuOpen(false);
    if (isSuccess) {
      resetForm();
    }
    onClose();
  };

  const toggleCategory = (tag: string) => {
    setKategori((prev) =>
      prev.includes(tag) ? prev.filter((item) => item !== tag) : [...prev, tag]
    );
  };

  const removeCategory = (tag: string) => {
    setKategori((prev) => prev.filter((item) => item !== tag));
  };

  const handleAddCustomCategory = () => {
    const trimmed = customCategory.trim();
    if (!trimmed) return;
    setKategori((prev) =>
      prev.some((item) => item.toLowerCase() === trimmed.toLowerCase())
        ? prev
        : [...prev, trimmed]
    );
    setCustomCategory("");
  };

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    setErrorMessage(null);

    const effectiveKebutuhan =
      kebutuhan === "Lainnya" ? kebutuhanLainnya.trim() : kebutuhan.trim();

    if (!nama.trim()) {
      setErrorMessage("Nama wajib diisi.");
      return;
    }

    if (!email.trim() || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
      setErrorMessage("Mohon masukkan alamat Email yang valid.");
      return;
    }

    if (!effectiveKebutuhan) {
      setErrorMessage("Mohon sebutkan Kebutuhan Anda.");
      return;
    }

    if (!panjang.trim() || !lebar.trim() || !tinggi.trim()) {
      setErrorMessage("Mohon lengkapi Ukuran (P, L, T) dalam cm.");
      return;
    }

    if (kategori.length === 0) {
      setErrorMessage("Pilih minimal satu Kategori.");
      return;
    }

    setIsSubmitting(true);
    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          nama: nama.trim(),
          email: email.trim(),
          kebutuhan: effectiveKebutuhan,
          ukuran: {
            panjang: panjang.trim(),
            lebar: lebar.trim(),
            tinggi: tinggi.trim(),
          },
          kategori,
          lokasi: lokasi.trim(),
          area,
          waktu: waktu.trim(),
          tanggal: tanggal.trim(),
          catatan: catatan.trim(),
        }),
      });

      const data = await response.json().catch(() => ({}));
      if (!response.ok) {
        throw new Error(data.error || "Gagal mengirim inquiry.");
      }

      setIsSuccess(true);
    } catch (err: unknown) {
      const msg =
        err instanceof Error
          ? err.message
          : "Terjadi kesalahan saat mengirim inquiry.";
      setErrorMessage(msg);
    } finally {
      setIsSubmitting(false);
    }
  };

  if (!isOpen) return null;

  const allCategoryChoices = Array.from(
    new Set([...KATEGORI_OPTIONS, ...kategori])
  );

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label="Apa yang anda butuhkan?"
      className="fixed inset-0 z-[9999] flex items-center justify-center p-3 sm:p-5 bg-black/65 backdrop-blur-[5px] animate-[fadeIn_200ms_ease-out_both]"
      onClick={(e) => {
        if (e.target === e.currentTarget) handleClose();
      }}
    >
      <div
        className="relative w-full max-w-[760px] max-h-[92vh] overflow-y-auto bg-white border border-[#363636] shadow-[0_25px_60px_-10px_rgba(0,0,0,0.42)] px-6 py-7 sm:px-10 sm:py-9 text-[#1E1E1E] animate-[scaleUp_240ms_cubic-bezier(0.16,1,0.3,1)_both]"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header: Title + Square Maroon Close Button */}
        <div className="flex items-start justify-between gap-4 mb-6">
          <h2 className="font-[family-name:var(--font-arsenal)] text-[26px] sm:text-[34px] leading-[1.15] font-normal text-[#1E1E1E]">
            Apa yang anda butuhkan?
          </h2>
          <button
            type="button"
            onClick={handleClose}
            aria-label="Tutup popup kontak"
            className="shrink-0 flex h-10 w-10 items-center justify-center bg-[#4B002B] text-white transition-colors hover:bg-[#35001E] active:scale-95 cursor-pointer"
          >
            <svg
              width="14"
              height="14"
              viewBox="0 0 14 14"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
              aria-hidden="true"
            >
              <path
                d="M1 1L13 13M1 13L13 1"
                stroke="currentColor"
                strokeWidth="1.8"
                strokeLinecap="round"
              />
            </svg>
          </button>
        </div>

        {isSuccess ? (
          <div className="py-10 px-4 text-center border border-[#363636]/20 bg-[#FAF8F9]">
            <div className="mx-auto mb-4 flex h-14 w-14 items-center justify-center bg-[#4B002B] text-white">
              <svg
                width="26"
                height="26"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2.2"
                strokeLinecap="round"
                strokeLinejoin="round"
                aria-hidden="true"
              >
                <polyline points="20 6 9 17 4 12" />
              </svg>
            </div>
            <h3 className="font-[family-name:var(--font-arsenal)] text-[24px] font-bold text-[#1E1E1E] mb-2">
              Inquiry Berhasil Dikirim
            </h3>
            <p className="text-[14px] text-[#555] max-w-[440px] mx-auto leading-relaxed mb-6">
              Terima kasih, <span className="font-semibold text-[#1E1E1E]">{nama}</span>. Detail kebutuhan proyek Anda telah kami terima dan diteruskan ke tim Craftivation (<span className="font-medium text-[#4B002B]">corporate@craftivation.com</span>).
            </p>
            <div className="flex flex-col sm:flex-row items-center justify-center gap-3">
              <button
                type="button"
                onClick={resetForm}
                className="w-full sm:w-auto px-6 h-[42px] border border-[#363636] bg-white text-[#1E1E1E] text-[14px] font-medium hover:bg-[#F3F3F3] transition-colors cursor-pointer"
              >
                Kirim Inquiry Lain
              </button>
              <button
                type="button"
                onClick={handleClose}
                className="w-full sm:w-auto px-8 h-[42px] bg-[#4B002B] text-white text-[14px] font-medium hover:bg-[#35001E] transition-colors cursor-pointer"
              >
                Selesai
              </button>
            </div>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="space-y-5" noValidate>
            {/* Row 1: Nama* & Email* */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 sm:gap-5">
              <div>
                <label
                  htmlFor="contact-nama"
                  className="block font-[family-name:var(--font-arsenal)] text-[16px] text-[#4B002B] mb-2"
                >
                  Nama<span className="text-[#4B002B]">*</span>
                </label>
                <input
                  id="contact-nama"
                  type="text"
                  required
                  value={nama}
                  onChange={(e) => setNama(e.target.value)}
                  placeholder="Your Name"
                  className="w-full h-[46px] px-4 border border-[#363636] bg-white text-[14px] text-[#1E1E1E] placeholder:text-[#8E8E8E] focus:outline-none focus:border-[#4B002B] focus:ring-1 focus:ring-[#4B002B]"
                />
              </div>

              <div>
                <label
                  htmlFor="contact-email"
                  className="block font-[family-name:var(--font-arsenal)] text-[16px] text-[#4B002B] mb-2"
                >
                  Email<span className="text-[#4B002B]">*</span>
                </label>
                <input
                  id="contact-email"
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="hello@brand.com"
                  className="w-full h-[46px] px-4 border border-[#363636] bg-white text-[14px] text-[#1E1E1E] placeholder:text-[#8E8E8E] focus:outline-none focus:border-[#4B002B] focus:ring-1 focus:ring-[#4B002B]"
                />
              </div>
            </div>

            {/* Row 2: Kebutuhan* & Ukuran* */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 sm:gap-5">
              <div>
                <label
                  htmlFor="contact-kebutuhan"
                  className="block font-[family-name:var(--font-arsenal)] text-[16px] text-[#4B002B] mb-2"
                >
                  Kebutuhan<span className="text-[#4B002B]">*</span>
                </label>
                <div className="relative">
                  <select
                    id="contact-kebutuhan"
                    required
                    value={kebutuhan}
                    onChange={(e) => setKebutuhan(e.target.value)}
                    className="w-full h-[46px] px-4 pr-10 border border-[#363636] bg-white text-[14px] text-[#4B002B] font-medium appearance-none focus:outline-none focus:border-[#4B002B] focus:ring-1 focus:ring-[#4B002B] cursor-pointer"
                  >
                    {kebutuhanOptions.map((opt) => (
                      <option key={opt} value={opt}>
                        {opt}
                      </option>
                    ))}
                  </select>
                  <svg
                    width="14"
                    height="14"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="#1E1E1E"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    aria-hidden="true"
                    className="pointer-events-none absolute right-3.5 top-1/2 -translate-y-1/2"
                  >
                    <polyline points="6 9 12 15 18 9" />
                  </svg>
                </div>
                {kebutuhan === "Lainnya" && (
                  <input
                    type="text"
                    value={kebutuhanLainnya}
                    onChange={(e) => setKebutuhanLainnya(e.target.value)}
                    placeholder="Sebutkan kebutuhan Anda..."
                    aria-label="Kebutuhan kustom"
                    className="mt-2 w-full h-[42px] px-4 border border-[#363636] bg-white text-[13.5px] text-[#1E1E1E] placeholder:text-[#8E8E8E] focus:outline-none focus:border-[#4B002B] focus:ring-1 focus:ring-[#4B002B]"
                  />
                )}
              </div>

              <div>
                <span className="block font-[family-name:var(--font-arsenal)] text-[16px] text-[#4B002B] mb-2">
                  Ukuran<span className="text-[#4B002B]">*</span>
                </span>
                <div className="grid grid-cols-3 h-[46px] border border-[#363636] bg-white divide-x divide-[#E5E5E5]">
                  <label className="flex items-center justify-between px-2.5 sm:px-3 gap-1 cursor-text">
                    <span className="text-[13px] text-[#1E1E1E] font-medium">P</span>
                    <input
                      type="text"
                      inputMode="decimal"
                      aria-label="Panjang (cm)"
                      value={panjang}
                      onChange={(e) => setPanjang(e.target.value)}
                      placeholder="120"
                      className="w-full min-w-0 text-center text-[13px] text-[#1E1E1E] focus:outline-none"
                    />
                    <span className="text-[12px] text-[#8E8E8E]">cm</span>
                  </label>
                  <label className="flex items-center justify-between px-2.5 sm:px-3 gap-1 cursor-text">
                    <span className="text-[13px] text-[#1E1E1E] font-medium">L</span>
                    <input
                      type="text"
                      inputMode="decimal"
                      aria-label="Lebar (cm)"
                      value={lebar}
                      onChange={(e) => setLebar(e.target.value)}
                      placeholder="120"
                      className="w-full min-w-0 text-center text-[13px] text-[#1E1E1E] focus:outline-none"
                    />
                    <span className="text-[12px] text-[#8E8E8E]">cm</span>
                  </label>
                  <label className="flex items-center justify-between px-2.5 sm:px-3 gap-1 cursor-text">
                    <span className="text-[13px] text-[#1E1E1E] font-medium">T</span>
                    <input
                      type="text"
                      inputMode="decimal"
                      aria-label="Tinggi (cm)"
                      value={tinggi}
                      onChange={(e) => setTinggi(e.target.value)}
                      placeholder="120"
                      className="w-full min-w-0 text-center text-[13px] text-[#1E1E1E] focus:outline-none"
                    />
                    <span className="text-[12px] text-[#8E8E8E]">cm</span>
                  </label>
                </div>
              </div>
            </div>

            {/* Row 3: Kategori* */}
            <div className="relative" ref={categoryMenuRef}>
              <span className="block font-[family-name:var(--font-arsenal)] text-[16px] text-[#4B002B] mb-2">
                Kategori<span className="text-[#4B002B]">*</span>
              </span>
              <div
                onClick={() => setIsCategoryMenuOpen((prev) => !prev)}
                className="min-h-[48px] px-3 py-2 border border-[#363636] bg-white flex items-center justify-between gap-2 cursor-pointer"
              >
                <div className="flex flex-wrap items-center gap-2">
                  {kategori.length === 0 ? (
                    <span className="text-[13px] text-[#8E8E8E] px-1">
                      Klik + untuk memilih kategori
                    </span>
                  ) : (
                    kategori.map((item) => (
                      <span
                        key={item}
                        onClick={(e) => e.stopPropagation()}
                        className="inline-flex items-center gap-2 bg-[#F2F2F2] text-[#1E1E1E] text-[13px] px-3 py-1"
                      >
                        <span>{item}</span>
                        <button
                          type="button"
                          onClick={(e) => {
                            e.stopPropagation();
                            removeCategory(item);
                          }}
                          aria-label={`Hapus kategori ${item}`}
                          className="inline-flex h-4 w-4 items-center justify-center rounded-full border border-[#B5B5B5] text-[#7A7A7A] hover:border-[#4B002B] hover:text-[#4B002B] transition-colors cursor-pointer"
                        >
                          <svg
                            width="8"
                            height="8"
                            viewBox="0 0 10 10"
                            fill="none"
                            aria-hidden="true"
                          >
                            <path
                              d="M2 2L8 8M2 8L8 2"
                              stroke="currentColor"
                              strokeWidth="1.5"
                              strokeLinecap="round"
                            />
                          </svg>
                        </button>
                      </span>
                    ))
                  )}
                </div>

                <button
                  type="button"
                  onClick={(e) => {
                    e.stopPropagation();
                    setIsCategoryMenuOpen((prev) => !prev);
                  }}
                  aria-label="Tambah atau ubah kategori"
                  aria-expanded={isCategoryMenuOpen}
                  className="shrink-0 flex h-7 w-7 items-center justify-center text-[#8A8A8A] hover:text-[#4B002B] transition-colors cursor-pointer"
                >
                  <svg
                    width="18"
                    height="18"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="1.8"
                    strokeLinecap="round"
                    aria-hidden="true"
                  >
                    <line x1="12" y1="5" x2="12" y2="19" />
                    <line x1="5" y1="12" x2="19" y2="12" />
                  </svg>
                </button>
              </div>

              {isCategoryMenuOpen && (
                <div className="absolute left-0 right-0 mt-1 z-30 border border-[#363636] bg-white shadow-lg p-3.5 space-y-3">
                  <div className="flex items-center justify-between">
                    <span className="text-[12px] font-semibold uppercase tracking-wider text-[#666]">
                      Pilih Kategori ({kategori.length} dipilih)
                    </span>
                    <button
                      type="button"
                      onClick={() => setIsCategoryMenuOpen(false)}
                      className="text-[12px] font-semibold text-[#4B002B] hover:underline cursor-pointer"
                    >
                      Selesai
                    </button>
                  </div>
                  <div className="flex flex-wrap gap-1.5">
                    {allCategoryChoices.map((choice) => {
                      const selected = kategori.includes(choice);
                      return (
                        <button
                          key={choice}
                          type="button"
                          onClick={() => toggleCategory(choice)}
                          className={`px-2.5 py-1 text-[12.5px] border transition-colors cursor-pointer ${
                            selected
                              ? "border-[#4B002B] bg-[#4B002B] text-white"
                              : "border-[#D4D4D4] bg-[#FAFAFA] text-[#1E1E1E] hover:border-[#4B002B] hover:text-[#4B002B]"
                          }`}
                        >
                          {selected ? `✓ ${choice}` : `+ ${choice}`}
                        </button>
                      );
                    })}
                  </div>
                  <div className="flex items-center gap-2 pt-1 border-t border-[#ECECEC]">
                    <input
                      type="text"
                      value={customCategory}
                      onChange={(e) => setCustomCategory(e.target.value)}
                      onKeyDown={(e) => {
                        if (e.key === "Enter") {
                          e.preventDefault();
                          handleAddCustomCategory();
                        }
                      }}
                      placeholder="Tambah kategori lainnya..."
                      className="flex-1 h-[36px] px-3 border border-[#D4D4D4] text-[13px] text-[#1E1E1E] focus:outline-none focus:border-[#4B002B]"
                    />
                    <button
                      type="button"
                      onClick={handleAddCustomCategory}
                      className="h-[36px] px-3.5 bg-[#4B002B] text-white text-[12.5px] font-medium hover:bg-[#35001E] transition-colors cursor-pointer"
                    >
                      Tambah
                    </button>
                  </div>
                </div>
              )}
            </div>

            {/* Row 4: Lokasi & Area */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 sm:gap-5">
              <div>
                <label
                  htmlFor="contact-lokasi"
                  className="block font-[family-name:var(--font-arsenal)] text-[16px] text-[#4B002B] mb-2"
                >
                  Lokasi
                </label>
                <input
                  id="contact-lokasi"
                  type="text"
                  list="craftivation-lokasi-list"
                  value={lokasi}
                  onChange={(e) => setLokasi(e.target.value)}
                  placeholder="Lokasi"
                  className="w-full h-[46px] px-4 border border-[#363636] bg-white text-[14px] text-[#1E1E1E] placeholder:text-[#8E8E8E] focus:outline-none focus:border-[#4B002B] focus:ring-1 focus:ring-[#4B002B]"
                />
                <datalist id="craftivation-lokasi-list">
                  {LOKASI_SUGGESTIONS.map((loc) => (
                    <option key={loc} value={loc} />
                  ))}
                </datalist>
              </div>

              <div>
                <span className="block font-[family-name:var(--font-arsenal)] text-[16px] text-[#4B002B] mb-2">
                  Area
                </span>
                <div className="grid grid-cols-2 h-[46px] border border-[#363636] bg-white">
                  <button
                    type="button"
                    onClick={() => setArea("Indoor")}
                    className={`h-full text-[14px] font-medium transition-colors cursor-pointer ${
                      area === "Indoor"
                        ? "bg-[#4B002B] text-white"
                        : "bg-white text-[#1E1E1E] hover:bg-[#FAF5F7]"
                    }`}
                  >
                    Indoor
                  </button>
                  <button
                    type="button"
                    onClick={() => setArea("Outdoor")}
                    className={`h-full text-[14px] font-medium transition-colors cursor-pointer ${
                      area === "Outdoor"
                        ? "bg-[#4B002B] text-white"
                        : "bg-white text-[#1E1E1E] hover:bg-[#FAF5F7]"
                    }`}
                  >
                    Outdoor
                  </button>
                </div>
              </div>
            </div>

            {/* Row 5: Waktu & Tanggal */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 sm:gap-5">
              <div>
                <label
                  htmlFor="contact-waktu"
                  className="block font-[family-name:var(--font-arsenal)] text-[16px] text-[#4B002B] mb-2"
                >
                  Waktu
                </label>
                <div className="relative flex items-center h-[46px] border border-[#363636] bg-white px-4">
                  <svg
                    width="18"
                    height="18"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="#1E1E1E"
                    strokeWidth="1.8"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    aria-hidden="true"
                    className="shrink-0 mr-3"
                  >
                    <circle cx="12" cy="12" r="9" />
                    <polyline points="12 7 12 12 15.5 13.5" />
                  </svg>
                  <input
                    id="contact-waktu"
                    type="time"
                    value={waktu}
                    onChange={(e) => setWaktu(e.target.value)}
                    className="w-full bg-transparent text-right text-[14px] text-[#1E1E1E] focus:outline-none cursor-pointer"
                  />
                </div>
              </div>

              <div>
                <label
                  htmlFor="contact-tanggal"
                  className="block font-[family-name:var(--font-arsenal)] text-[16px] text-[#4B002B] mb-2"
                >
                  Tanggal
                </label>
                <div className="relative flex items-center h-[46px] border border-[#363636] bg-white px-4">
                  <svg
                    width="18"
                    height="18"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="#1E1E1E"
                    strokeWidth="1.8"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    aria-hidden="true"
                    className="shrink-0 mr-3"
                  >
                    <rect x="3" y="4" width="18" height="18" rx="2" ry="2" />
                    <line x1="16" y1="2" x2="16" y2="6" />
                    <line x1="8" y1="2" x2="8" y2="6" />
                    <line x1="3" y1="10" x2="21" y2="10" />
                  </svg>
                  <input
                    id="contact-tanggal"
                    type="date"
                    value={tanggal}
                    onChange={(e) => setTanggal(e.target.value)}
                    className="w-full bg-transparent text-right text-[14px] text-[#1E1E1E] focus:outline-none cursor-pointer"
                  />
                </div>
              </div>
            </div>

            {/* Row 6: Catatan */}
            <div>
              <label
                htmlFor="contact-catatan"
                className="block font-[family-name:var(--font-arsenal)] text-[16px] text-[#4B002B] mb-2"
              >
                Catatan
              </label>
              <textarea
                id="contact-catatan"
                rows={4}
                value={catatan}
                onChange={(e) => setCatatan(e.target.value)}
                placeholder="Describe your project"
                className="w-full p-4 border border-[#363636] bg-white text-[14px] text-[#1E1E1E] placeholder:text-[#8E8E8E] resize-y focus:outline-none focus:border-[#4B002B] focus:ring-1 focus:ring-[#4B002B]"
              />
            </div>

            {errorMessage && (
              <div
                role="alert"
                className="border border-red-300 bg-red-50 px-4 py-2.5 text-[13px] text-red-700"
              >
                {errorMessage}
              </div>
            )}

            {/* Submit Button */}
            <button
              type="submit"
              disabled={isSubmitting}
              className="w-full h-[48px] bg-[#4B002B] text-white text-[15px] font-medium tracking-wide transition-colors hover:bg-[#35001E] active:scale-[0.99] disabled:opacity-60 disabled:cursor-not-allowed cursor-pointer"
            >
              {isSubmitting ? "Sending Inquiry..." : "Send Inquiry"}
            </button>
          </form>
        )}
      </div>
    </div>
  );
}
