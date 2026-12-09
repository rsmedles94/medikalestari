"use client";

import React, { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { AnimatePresence, motion } from "framer-motion";
import { Search, ChevronDown, ChevronUp, UserRound, X } from "lucide-react";
import { useAuth } from "@/context/AuthProvider";
import { usePathname, useRouter } from "next/navigation";
import NavbarMobile from "./NavbarMobile";

interface NavbarClientProps {
  logoNode: React.ReactNode;
}

/* ========================================================= */
/* DATA                                                       */
/* ========================================================= */

type MenuItem =
  | { label: string; href: string }
  | { label: string; specialty: string };

interface MegaMenu {
  key: string;
  label: string;
  columns: MenuItem[][];
}

const UTILITY_LINKS = [
  { label: "Portal Pasien", href: "/alur-pendaftaran" },
  { label: "Karir", href: "/careers" },
  { label: "Kontak", href: "/kontak-kami" },
];

// spesialisasi: label sama dengan nilai filter
const specialty = (name: string): MenuItem => ({
  label: name,
  specialty: name,
});

const MEGA_MENUS: MegaMenu[] = [
  {
    key: "Cari Dokter",
    label: "Temukan Dokter",
    columns: [
      [
        { label: "Semua Dokter", href: "/dokter" },
        { label: "Jadwal Dokter", href: "/jadwal-dokter" },
      ],
      [
        specialty("Spesialis Penyakit Dalam"),
        specialty("Spesialis Bedah Umum"),
        specialty("Spesialis Saraf"),
        specialty("Spesialis Orthopedi"),
      ],
      [
        specialty("Spesialis Paru"),
        specialty("Spesialis Jantung & Pembuluh Darah"),
        specialty("Spesialis THT"),
        specialty("Spesialis Anak"),
      ],
      [
        specialty("Spesialis Mata"),
        specialty("Spesialis Obgyn"),
        specialty("Spesialis Gigi"),
        specialty("Spesialis Fisioterapi"),
      ],
    ],
  },
  {
    key: "Fasilitas & Layanan",
    label: "Fasilitas & Layanan",
    columns: [
      [
        { label: "Medical Checkup", href: "/services/medical-checkup" },
        { label: "Poli Klinik Spesialis", href: "/services/poli-klinik" },
        { label: "Unit Gawat Darurat (24 Jam)", href: "/services/emergency" },
      ],
      [
        { label: "Kamar Perawatan", href: "/services/kamar-perawatan" },
        { label: "Tarif Kamar", href: "/tarif-kamar" },
        { label: "Ketersediaan Kamar", href: "/ketersediaan-kamar" },
      ],
      [
        { label: "Paket Promo Kesehatan", href: "/promo" },
        { label: "Asuransi & Rekanan", href: "/asuransi-rekanan" },
      ],
    ],
  },
  {
    key: "Profil",
    label: "Informasi",
    columns: [
      [
        { label: "Tentang Kami", href: "/tentang-kami" },
        { label: "Karir & Kesempatan Kerja", href: "/careers" },
      ],
      [
        { label: "Kontak Kami", href: "/kontak-kami" },
        { label: "Syarat & Ketentuan Layanan", href: "/syarat-ketentuan" },
      ],
    ],
  },
];

// ukuran teks menyesuaikan layar: tablet 15px, laptop 17px, desktop 20px
const MENU_ITEM_CLASS =
  "cursor-pointer text-left text-[15px] font-light leading-snug text-black lg:text-[17px] xl:text-[18px] min-[1700px]:text-[20px]";

// tablet (md): kolom dibuat 2 / 3 per baris agar teks tidak sempit;
// laptop ke atas (lg+): semua kolom sejajar dengan lebar maksimal 300px
// dan jumlah kolom berbeda tetap di tengah panel
const COLUMN_GRID_CLASS: Record<number, string> = {
  2: "grid-cols-2 lg:grid-cols-[repeat(2,minmax(0,300px))]",
  3: "grid-cols-3 lg:grid-cols-[repeat(3,minmax(0,300px))]",
  4: "grid-cols-2 lg:grid-cols-[repeat(4,minmax(0,300px))]",
};

/* ---------- search spesialisasi ---------- */

const normalize = (value: string) =>
  value.toLowerCase().replace(/[^a-z0-9]/g, "");

interface SpecialtyOption {
  label: string;
  specialty: string;
  searchText: string;
}

// daftar spesialisasi diambil dari data menu
const SPECIALTY_OPTIONS: SpecialtyOption[] = MEGA_MENUS.flatMap((menu) =>
  menu.columns.flat(),
).flatMap((item) =>
  "specialty" in item
    ? [
        {
          label: item.label,
          specialty: item.specialty,
          searchText: `${normalize(item.label)}|${normalize(item.specialty)}`,
        },
      ]
    : [],
);

const MAX_SUGGESTIONS = 6;

/* ========================================================= */
/* KOMPONEN                                                   */
/* ========================================================= */

const NavbarClient: React.FC<NavbarClientProps> = ({ logoNode }) => {
  const pathname = usePathname();
  const router = useRouter();
  const { isAuthenticated } = useAuth();

  const [activeMenu, setActiveMenu] = useState<string | null>(null);
  const [language, setLanguage] = useState<"ID" | "EN">("ID");
  const [searchQuery, setSearchQuery] = useState("");
  const [isScrolled, setIsScrolled] = useState(false);
  const [isSuggestionOpen, setIsSuggestionOpen] = useState(false);
  const [activeSuggestion, setActiveSuggestion] = useState(-1);
  const [prevPathname, setPrevPathname] = useState(pathname);

  const searchInputRef = useRef<HTMLInputElement>(null);

  // tutup mega menu saat route berubah
  if (pathname !== prevPathname) {
    setPrevPathname(pathname);
    setActiveMenu(null);
  }

  // scroll
  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 40);
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  // escape
  useEffect(() => {
    if (!activeMenu) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setActiveMenu(null);
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [activeMenu]);

  const toggleLanguage = () => {
    setLanguage((prev) => (prev === "ID" ? "EN" : "ID"));
  };

  const handleMenuClick = (menuKey: string) => {
    // search akan hide, tutup saran supaya tidak muncul lagi saat menu ditutup
    setIsSuggestionOpen(false);
    setActiveSuggestion(-1);
    setActiveMenu((prev) => (prev === menuKey ? null : menuKey));
  };

  const closeMenu = () => setActiveMenu(null);

  // logo: scroll ke atas jika sudah di beranda
  const handleLogoClick = (e: React.MouseEvent) => {
    closeMenu();
    if (pathname === "/") {
      e.preventDefault();
      window.scrollTo({ top: 0, behavior: "smooth" });
    }
  };

  // ringkas: logo mengecil & search hide (scroll atau mega menu terbuka)
  const isMenuOpen = activeMenu !== null;
  const isCompact = isScrolled || isMenuOpen;

  // saran spesialisasi
  const normalizedQuery = normalize(searchQuery);
  const suggestions = normalizedQuery
    ? SPECIALTY_OPTIONS.filter((option) =>
        option.searchText.includes(normalizedQuery),
      ).slice(0, MAX_SUGGESTIONS)
    : [];
  const showSuggestions =
    isSuggestionOpen && !isCompact && suggestions.length > 0;

  const resetSearch = () => {
    setSearchQuery("");
    setIsSuggestionOpen(false);
    setActiveSuggestion(-1);
  };

  const handleSpecialtyFilter = (specialty: string) => {
    setActiveMenu(null);
    router.push(`/dokter?specialty=${encodeURIComponent(specialty)}`);
  };

  const handleSuggestionSelect = (option: SpecialtyOption) => {
    handleSpecialtyFilter(option.specialty);
    resetSearch();
  };

  const handleSearchChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setSearchQuery(e.target.value);
    setIsSuggestionOpen(true);
    setActiveSuggestion(-1);
  };

  const handleSearchKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === "Escape") {
      setIsSuggestionOpen(false);
      setActiveSuggestion(-1);
      return;
    }
    if (!showSuggestions) return;

    if (e.key === "ArrowDown") {
      e.preventDefault();
      setActiveSuggestion((prev) => (prev + 1) % suggestions.length);
    } else if (e.key === "ArrowUp") {
      e.preventDefault();
      setActiveSuggestion((prev) =>
        prev <= 0 ? suggestions.length - 1 : prev - 1,
      );
    } else if (e.key === "Enter" && activeSuggestion >= 0) {
      e.preventDefault();
      handleSuggestionSelect(suggestions[activeSuggestion]);
    }
  };

  const handleSearchSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const query = searchQuery.trim();
    if (!query) return;

    // satu hasil: langsung filter spesialisasi
    if (suggestions.length === 1) {
      handleSpecialtyFilter(suggestions[0].specialty);
    } else {
      router.push(`/dokter?search=${encodeURIComponent(query)}`);
    }
    resetSearch();
  };

  const handleClearSearch = () => {
    resetSearch();
    searchInputRef.current?.focus();
  };

  const activeMenuData = MEGA_MENUS.find((m) => m.key === activeMenu) ?? null;
  const adminHref = isAuthenticated ? "/admin/dashboard" : "/admin/login";
  const adminLabel = isAuthenticated ? "Dashboard" : "Masuk";

  return (
    <header className="fixed left-0 right-0 top-0 z-50 w-full bg-white font-sans lg:border-b lg:border-gray-200 lg:shadow-xs">
      {/* mobile (< md): menu, search, scroll lock ada di NavbarMobile */}
      <NavbarMobile logoNode={logoNode} />

      {/* tablet & desktop (>= md): ukuran menyesuaikan md / lg / xl */}
      <div className="hidden lg:block">
        {/* utility bar */}
        <div className="bg-[#003f88] text-[12px] font-normal text-white">
          <div className="flex h-7 items-stretch justify-between pl-4 lg:pl-6 xl:px-[16vw]">
            {/* quick links */}
            <nav aria-label="Tautan cepat">
              <ul className="flex h-full items-center gap-4 lg:gap-6">
                {UTILITY_LINKS.map((link) => (
                  <li key={link.href}>
                    <Link
                      href={link.href}
                      className="whitespace-nowrap hover:underline hover:opacity-100"
                    >
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </nav>

            <div className="flex items-center">
              {/* language */}
              <button
                type="button"
                onClick={toggleLanguage}
                aria-label={
                  language === "ID"
                    ? "Bahasa saat ini Indonesia. Klik untuk beralih ke English"
                    : "Current language English. Click to switch to Indonesian"
                }
                className="inline-flex items-center gap-2 px-3 font-semibold hover:underline lg:px-4"
              >
                <span
                  aria-hidden="true"
                  className="inline-flex items-center gap-1.5"
                >
                  {language === "ID" ? (
                    <>
                      <img
                        src="https://flagcdn.com/w40/id.png"
                        alt="Indonesia Flag"
                        className="w-5 h-3 "
                      />
                      <span>ID</span>
                    </>
                  ) : (
                    <>
                      <img
                        src="https://flagcdn.com/w40/gb.png"
                        alt="UK Flag"
                        className="w-5 h-3 "
                      />
                      <span>EN</span>
                    </>
                  )}
                </span>
              </button>

              {/* admin */}
              <Link
                href={adminHref}
                className="flex h-full items-center gap-2 bg-[#003f88] px-3 font-bold text-white lg:px-4"
              >
                <UserRound size={14} aria-hidden="true" />
                <span>{adminLabel}</span>
              </Link>
            </div>
          </div>
        </div>

        {/* main bar */}
        <div className="relative bg-white">
          <div className="flex min-h-[96px] items-center justify-between gap-4 px-4 py-5 lg:gap-6 lg:px-6 xl:px-[16vw]">
            {/* logo: skala 100% di tablet, 110% di laptop, 120% di desktop */}
            <Link
              href="/"
              onClick={handleLogoClick}
              aria-label="Beranda RS Medika Lestari"
              className="my-auto flex shrink-0 items-center"
            >
              <div
                className={`flex origin-left items-center transition-transform ${
                  isMenuOpen
                    ? "duration-150 ease-out"
                    : "duration-500 ease-in-out"
                } ${
                  isCompact
                    ? "scale-100"
                    : "scale-100 lg:scale-110 xl:scale-120"
                } ${isMenuOpen && !isScrolled ? "-translate-y-6" : ""}`}
              >
                {logoNode}
              </div>
            </Link>

            {/* menu & search */}
            <div className="relative ml-auto flex min-w-0 flex-1 flex-col items-end justify-center gap-2.5">
              {/* menu: teks, jarak, dan panah mengecil di tablet; tidak pernah turun baris */}
              <nav aria-label="Menu utama">
                <ul className="flex items-center justify-end gap-4 text-[14px] font-medium text-black lg:gap-6 lg:text-[16px] xl:gap-9 xl:text-[18px]">
                  {MEGA_MENUS.map((menu) => {
                    const isOpen = activeMenu === menu.key;
                    return (
                      <li key={menu.key} className="shrink-0">
                        <button
                          type="button"
                          onClick={() => handleMenuClick(menu.key)}
                          aria-expanded={isOpen}
                          aria-controls="mega-menu-panel"
                          className={`flex cursor-pointer items-center gap-1.5 whitespace-nowrap py-1 transition-colors hover:text-[#003f88] lg:gap-2 ${
                            isOpen ? "text-[#003f88]" : ""
                          }`}
                        >
                          <span>{menu.label}</span>
                          <span
                            aria-hidden="true"
                            className="block h-5 w-5 shrink-0 lg:h-6 lg:w-6 xl:h-[30px] xl:w-[30px]"
                          >
                            {isOpen ? (
                              <ChevronUp size="100%" className="stroke-[2]" />
                            ) : (
                              <ChevronDown size="100%" className="stroke-[2]" />
                            )}
                          </span>
                        </button>
                      </li>
                    );
                  })}
                </ul>
              </nav>

              {/* search (scroll: animasi, mega menu terbuka: invisible, ruang tetap) */}
              <AnimatePresence>
                {!isScrolled && (
                  <motion.div
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: "auto", opacity: 1 }}
                    exit={{ height: 0, opacity: 0 }}
                    transition={{ duration: 0.2, ease: "easeInOut" }}
                    className={`w-full max-w-xl overflow-hidden ${isMenuOpen ? "invisible" : ""}`}
                  >
                    <form
                      role="search"
                      onSubmit={handleSearchSubmit}
                      className="flex w-full items-center overflow-hidden rounded-md border border-gray-400 bg-white shadow-xs focus-within:border-[#003f88]"
                    >
                      <label htmlFor="navbar-search" className="sr-only">
                        Cari dokter atau spesialisasi
                      </label>
                      <span className="pl-3.5 text-gray-500" aria-hidden="true">
                        <Search size={18} />
                      </span>
                      <input
                        id="navbar-search"
                        ref={searchInputRef}
                        type="search"
                        value={searchQuery}
                        onChange={handleSearchChange}
                        onFocus={() => setIsSuggestionOpen(true)}
                        onBlur={() => setIsSuggestionOpen(false)}
                        onKeyDown={handleSearchKeyDown}
                        role="combobox"
                        aria-expanded={showSuggestions}
                        aria-controls="navbar-search-listbox"
                        aria-autocomplete="list"
                        aria-activedescendant={
                          showSuggestions && activeSuggestion >= 0
                            ? `navbar-search-option-${activeSuggestion}`
                            : undefined
                        }
                        placeholder="Nama Dokter atau Spesialisasi"
                        autoComplete="off"
                        className="w-full min-w-0 px-3 py-2 text-sm font-normal text-neutral-700 placeholder-gray-400 focus:outline-none [&::-webkit-search-cancel-button]:appearance-none"
                      />
                      {searchQuery && (
                        <button
                          type="button"
                          onClick={handleClearSearch}
                          className="mr-1 p-1 text-gray-400 hover:text-gray-600"
                          aria-label="Bersihkan pencarian"
                        >
                          <X size={16} aria-hidden="true" />
                        </button>
                      )}
                      <button
                        type="submit"
                        className="shrink-0 cursor-pointer bg-[#003f88] px-4 py-2 text-sm font-bold text-white transition-colors duration-700 hover:bg-[#002f66] lg:px-5"
                      >
                        Temukan
                      </button>
                    </form>
                  </motion.div>
                )}
              </AnimatePresence>

              {/* suggestions */}
              {showSuggestions && (
                <ul
                  id="navbar-search-listbox"
                  role="listbox"
                  aria-label="Saran spesialisasi"
                  onMouseDown={(e) => e.preventDefault()}
                  className="absolute right-0 top-full z-50 mt-1 w-full max-w-xl overflow-hidden rounded-md border border-gray-300 bg-white shadow-2xl"
                >
                  {suggestions.map((option, index) => (
                    <li
                      key={option.specialty}
                      id={`navbar-search-option-${index}`}
                      role="option"
                      aria-selected={index === activeSuggestion}
                      onClick={() => handleSuggestionSelect(option)}
                      onMouseEnter={() => setActiveSuggestion(index)}
                      className={`flex cursor-pointer items-center justify-between gap-4 px-4 py-2.5 text-sm font-bold text-gray-900 ${
                        index === activeSuggestion
                          ? "bg-gray-100 text-[#003f88]"
                          : ""
                      }`}
                    >
                      <span>{option.label}</span>
                    </li>
                  ))}
                </ul>
              )}
            </div>
          </div>

          {/* mega menu: padding, jarak, dan tinggi menyesuaikan md / lg / xl */}
          {activeMenuData && (
            <div
              id="mega-menu-panel"
              role="region"
              aria-label={activeMenuData.label}
              className={`pointer-events-none absolute inset-x-0 z-50 px-4 ${
                isScrolled ? "top-[calc(100%-14px)]" : "top-[calc(100%-46px)]"
              }`}
            >
              <div className="pointer-events-auto relative flex h-auto min-h-[200px] max-h-[80vh] w-full overflow-y-auto border border-gray-200 bg-white px-6 py-8 antialiased shadow-2xl lg:px-10 lg:py-8 xl:h-[230px] xl:px-12 xl:py-8 min-[1700px]:h-[300px] min-[1700px]:py-12 2xl:px-[100px]">
                {/* close */}
                <button
                  type="button"
                  onClick={closeMenu}
                  className="absolute right-6 top-6 -mr-1 -mt-1 cursor-pointer p-1 text-black lg:right-10 lg:top-8 xl:right-12 xl:top-8 min-[1700px]:top-12 2xl:right-[100px]"
                  aria-label="Tutup Menu"
                >
                  <span
                    aria-hidden="true"
                    className="block h-8 w-8 lg:h-10 lg:w-10 xl:h-[45px] xl:w-[45px]"
                  >
                    <X size="100%" strokeWidth={1} />
                  </span>
                </button>

                {/* columns: ruang kanan disisakan agar tidak tertutup tombol close */}
                <div
                  className={`my-auto grid w-full justify-center gap-x-6 gap-y-6 pr-10 lg:gap-8 lg:pr-12 xl:gap-10 xl:pr-0 ${
                    COLUMN_GRID_CLASS[activeMenuData.columns.length] ??
                    COLUMN_GRID_CLASS[4]
                  }`}
                >
                  {activeMenuData.columns.map((column, columnIndex) => (
                    <ul
                      key={column[0].label}
                      className={`space-y-1.5 lg:space-y-2 ${
                        activeMenuData.key === "Cari Dokter" &&
                        columnIndex === 0
                          ? "lg:border-r lg:border-gray-300"
                          : ""
                      }`}
                    >
                      {column.map((item) => (
                        <li key={item.label}>
                          {"href" in item ? (
                            <Link
                              href={item.href}
                              onClick={closeMenu}
                              className={MENU_ITEM_CLASS}
                            >
                              {item.label}
                            </Link>
                          ) : (
                            <button
                              type="button"
                              onClick={() =>
                                handleSpecialtyFilter(item.specialty)
                              }
                              className={MENU_ITEM_CLASS}
                            >
                              {item.label}
                            </button>
                          )}
                        </li>
                      ))}
                    </ul>
                  ))}
                </div>
              </div>
            </div>
          )}
        </div>
      </div>
    </header>
  );
};

export default NavbarClient;
