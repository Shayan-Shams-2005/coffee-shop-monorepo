
"use client";

import { useState, useEffect, useRef } from "react";
import Link from "next/link";
import { Coffee, Percent, Menu, X } from "lucide-react";

import { siteConfig } from "../../../config/site";
import { MegaMenu } from "./MegaMenu";
import { CartButton } from "./CartButton";
import { AuthButton } from "./AuthButton";
import { ThemeCoffeeToggle } from "../../../components/ThemeCoffeeToggle";
import { SearchDropdown } from "../../search/SearchDropdown";

export function Navbar() {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [isBottomNavVisible, setIsBottomNavVisible] = useState(true);

  const headerRef = useRef<HTMLElement>(null);

  // ================= SCROLL DIRECTION =================
  useEffect(() => {
    let lastScrollY = window.scrollY;

    const handleScroll = () => {
      const currentScrollY = window.scrollY;

      if (currentScrollY < 80) {
        setIsBottomNavVisible(true);
        lastScrollY = currentScrollY;
        return;
      }

      const difference = currentScrollY - lastScrollY;

      if (difference > 5) {
        setIsBottomNavVisible(false);
      }

      if (difference < -5) {
        setIsBottomNavVisible(true);
      }

      lastScrollY = currentScrollY;
    };

    window.addEventListener("scroll", handleScroll, { passive: true });

    return () => {
      window.removeEventListener("scroll", handleScroll);
    };
  }, []);

  // ================= DYNAMIC STICKY OFFSET =================
  useEffect(() => {
    const updateStickyOffset = () => {
      const isDesktop = window.innerWidth >= 1024;

      let offset: number;

      if (isDesktop) {
        // Header top: 60px
        // First row: 64px
        // Second row: 48px when visible
        offset = 60 + 64 + (isBottomNavVisible ? 48 : 0);
      } else {
        // Mobile header top: 64px
        // Mobile header height: 64px
        offset = 64 + 64;
      }

      document.documentElement.style.setProperty(
        "--header-sticky-offset",
        `${offset}px`
      );
    };

    updateStickyOffset();

    window.addEventListener("resize", updateStickyOffset);

    return () => {
      window.removeEventListener("resize", updateStickyOffset);
    };
  }, [isBottomNavVisible]);

  // ================= MOBILE MENU =================
  useEffect(() => {
    if (!isMobileMenuOpen) return;

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setIsMobileMenuOpen(false);
      }
    };

    window.addEventListener("keydown", handleKeyDown);

    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [isMobileMenuOpen]);

  const closeMobileMenu = () => {
    setIsMobileMenuOpen(false);
  };

  return (
    <>
      {/* ================= HEADER ================= */}
      <header
        ref={headerRef}
        dir="rtl"
        className="
          fixed top-16 lg:top-[60px] left-0 right-0 z-[100]
          w-full
          bg-[#FCF9F5]/95 dark:bg-[#1A1412]/95
          backdrop-blur-md
          border-b border-[#E3C3A4]/30
          shadow-sm
        "
      >
        {/* ================= DESKTOP HEADER ================= */}
        <div className="hidden lg:block">
          <div className="max-w-[1600px] mx-auto px-6">
            {/* ROW 1: Logo / Search / Tools */}
            <div className="relative z-[130] h-[64px] flex items-center gap-5">
              {/* Logo */}
              <Link
                href="/"
                className="
                  shrink-0 flex items-center gap-2
                  text-[#2C1E16] dark:text-white
                  hover:text-[#C68E58]
                  transition-colors
                "
              >
                <Coffee className="w-9 h-9 text-[#C68E58]" />

                <span className="text-2xl font-black tracking-tight whitespace-nowrap">
                  نئو کافه
                </span>
              </Link>

              {/* Search */}
              <div
                className="
                  relative z-[130]
                  flex-1
                  max-w-[560px]
                  scale-[0.95]
                  origin-right
                "
              >
                <SearchDropdown />
              </div>

              {/* Tools */}
              <div
                className="
                  relative z-0
                  shrink-0
                  flex items-center justify-end
                  gap-3
                  ms-auto
                  scale-[0.92]
                  origin-left
                  text-[#2C1E16] dark:text-white
                "
              >
                <ThemeCoffeeToggle />
                <AuthButton />
                <CartButton />
              </div>
            </div>

            {/* ROW 2: Categories + Navigation */}
            <div
              className={`
                relative z-0
                flex items-center justify-start gap-4 xl:gap-6
                border-t border-[#E3C3A4]/20
                dark:border-[#3c2317]
                transition-all duration-300 ease-in-out
                ${
                  isBottomNavVisible
                    ? "max-h-12 min-h-12 opacity-100 translate-y-0"
                    : "max-h-0 min-h-0 opacity-0 -translate-y-3 border-transparent pointer-events-none"
                }
              `}
            >
              {/* Categories */}
              <div className="relative z-0 shrink-0">
                <MegaMenu headerRef={headerRef} />
              </div>

              {/* Navigation Links */}
              <nav
                className="
                  flex items-center justify-start
                  gap-3 xl:gap-6
                  text-[#3D2616] dark:text-[#E3C3A4]
                  font-medium
                  text-[12px] xl:text-[13px]
                  whitespace-nowrap
                "
              >
                {siteConfig.navLinks.map((link) => (
                  <Link
                    key={link.id}
                    href={link.href}
                    className={`
                      flex items-center gap-1
                      hover:text-[#C68E58]
                      transition-colors
                      ${
                        link.isOffer
                          ? "text-[#D95D39] hover:text-[#C44536] font-bold"
                          : ""
                      }
                    `}
                  >
                    {link.isOffer && (
                      <Percent className="w-3.5 h-3.5" />
                    )}

                    <span>{link.label}</span>
                  </Link>
                ))}
              </nav>
            </div>
          </div>
        </div>

        {/* ================= MOBILE HEADER ================= */}
        <div
          className="
            lg:hidden
            h-16
            px-3 sm:px-4
            flex items-center justify-between
          "
        >
          {/* Menu Button */}
          <div className="flex flex-1 items-center justify-start">
            <button
              type="button"
              onClick={() => setIsMobileMenuOpen((prev) => !prev)}
              aria-label={isMobileMenuOpen ? "بستن منو" : "باز کردن منو"}
              aria-expanded={isMobileMenuOpen}
              className="
                w-10 h-10
                flex items-center justify-center
                rounded-xl
                text-[#5C4033] dark:text-[#EAE0D5]
                hover:bg-[#E3C3A4]/20
                dark:hover:bg-white/10
                transition-colors
              "
            >
              {isMobileMenuOpen ? (
                <X className="w-6 h-6" />
              ) : (
                <Menu className="w-6 h-6" />
              )}
            </button>
          </div>

          {/* Logo */}
          <Link
            href="/"
            onClick={closeMobileMenu}
            className="
              shrink-0 flex items-center gap-1.5
              text-[#2C1E16] dark:text-white
              hover:text-[#C68E58]
              transition-colors
            "
          >
            <Coffee className="w-7 h-7 text-[#C68E58]" />

            <span className="text-lg font-black tracking-tight whitespace-nowrap">
              نئو کافه
            </span>
          </Link>

          {/* Mobile Tools */}
          <div
            className="
              flex flex-1 items-center justify-end
              gap-1.5
              text-[#2C1E16] dark:text-white
            "
          >
            <SearchDropdown />
            <CartButton />
          </div>
        </div>
      </header>

      {/* Header Spacer */}
      <div className="h-32 lg:h-[172px] w-full shrink-0" />

      {/* ================= MOBILE DRAWER ================= */}
      {isMobileMenuOpen && (
        <>
          {/* Overlay */}
          <button
            type="button"
            aria-label="بستن منو"
            onClick={closeMobileMenu}
            className="
              lg:hidden
              fixed inset-0 top-32
              z-[110]
              bg-black/50
              backdrop-blur-[2px]
            "
          />

          {/* Drawer */}
          <aside
            dir="rtl"
            className="
              lg:hidden
              fixed top-32 right-0 bottom-0
              z-[111]
              w-[min(88vw,360px)]
              overflow-y-auto
              overscroll-contain
              bg-[#FCF9F5] dark:bg-[#1A1412]
              border-l border-[#E3C3A4]/30
              shadow-2xl
              animate-in slide-in-from-right duration-200
            "
          >
            {/* Drawer Header */}
            <div
              className="
                flex items-center justify-between
                px-5 py-4
                border-b border-[#E3C3A4]/30
                dark:border-[#3c2317]
              "
            >
              <div className="flex items-center gap-2">
                <Coffee className="w-5 h-5 text-[#C68E58]" />

                <span className="font-black text-[#3D2616] dark:text-white">
                  منوی نئو کافه
                </span>
              </div>

              <button
                type="button"
                onClick={closeMobileMenu}
                aria-label="بستن منو"
                className="
                  w-9 h-9 flex items-center justify-center
                  rounded-full
                  hover:bg-black/5 dark:hover:bg-white/10
                  text-[#5C4033] dark:text-[#EAE0D5]
                "
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Navigation Links */}
            <nav className="flex flex-col p-4 gap-1">
              {siteConfig.navLinks.map((link) => (
                <Link
                  key={link.id}
                  href={link.href}
                  onClick={closeMobileMenu}
                  className={`
                    flex items-center gap-2
                    px-4 py-3 rounded-xl
                    text-sm font-semibold
                    transition-colors
                    ${
                      link.isOffer
                        ? "text-[#D95D39] hover:bg-red-50 dark:hover:bg-red-950/30"
                        : "text-[#5C4033] dark:text-[#EAE0D5] hover:bg-[#E3C3A4]/20 dark:hover:bg-white/5"
                    }
                  `}
                >
                  {link.isOffer && (
                    <Percent className="w-4 h-4 shrink-0" />
                  )}

                  {link.label}
                </Link>
              ))}
            </nav>

            <div className="mx-5 border-t border-[#E3C3A4]/30 dark:border-[#3c2317]" />

            {/* Categories */}
            <div className="p-4">
              <p
                className="
                  text-xs font-bold
                  text-[#A08065] dark:text-[#C68E58]
                  mb-4 px-2
                "
              >
                دسته‌بندی محصولات
              </p>

              <MegaMenu />
            </div>

            <div className="mx-5 border-t border-[#E3C3A4]/30 dark:border-[#3c2317]" />

            {/* Theme */}
            <div
              className="
                flex items-center justify-between
                px-6 py-5
                text-sm font-semibold
                text-[#5C4033] dark:text-[#EAE0D5]
              "
            >
              <span>تغییر تم سایت</span>
              <ThemeCoffeeToggle />
            </div>

            <div className="mx-5 border-t border-[#E3C3A4]/30 dark:border-[#3c2317]" />

            {/* Account */}
            <div
              className="
                flex items-center justify-between
                px-6 py-5
                text-sm font-semibold
                text-[#5C4033] dark:text-[#EAE0D5]
              "
            >
              <span>حساب کاربری</span>
              <AuthButton />
            </div>

            {/* Footer */}
            <div
              className="
                px-5 py-6 text-center text-xs
                text-[#A08065] dark:text-[#8C7A6B]
              "
            >
              نئو کافه | تجربه‌ای متفاوت از قهوه
            </div>
          </aside>
        </>
      )}
    </>
  );
}
