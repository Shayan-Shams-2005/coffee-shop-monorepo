
"use client";

import { useState, useEffect, useRef, useCallback } from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowLeft, ArrowRight } from "lucide-react";

const SLIDES = [
  { id: 1, src: "/banners/1.jpg", alt: "لته آرت روی میز چوبی", href: "/shop" },
  { id: 2, src: "/banners/2.jpg", alt: "فنجان قهوه از نمای بالا", href: "/shop" },
  { id: 3, src: "/banners/3.jpg", alt: "فنجان در میان دانه‌های قهوه", href: "/shop" },
  { id: 4, src: "/banners/4.jpg", alt: "بافت دانه‌های قهوه رست شده", href: "/shop" },
  { id: 5, src: "/banners/5.jpg", alt: "تجهیزات باریستا و تهیه اسپرسو", href: "/shop" },
];

const AUTOPLAY_DELAY = 5000;
const SWIPE_THRESHOLD = 40;

export function Hero() {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [mousePos, setMousePos] = useState({ x: 0, y: 0 });
  const [showTooltip, setShowTooltip] = useState(false);
  const [isHovered, setIsHovered] = useState(false);

  const containerRef = useRef<HTMLElement | null>(null);
  const touchAreaRef = useRef<HTMLDivElement | null>(null);
  const timeoutRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  const startX = useRef(0);
  const startY = useRef(0);
  const isDragging = useRef(false);
  const suppressClick = useRef(false);

  const nextSlide = useCallback(() => {
    setCurrentIndex((prev) => (prev + 1) % SLIDES.length);
  }, []);

  const prevSlide = useCallback(() => {
    setCurrentIndex((prev) =>
      prev === 0 ? SLIDES.length - 1 : prev - 1
    );
  }, []);

  // Preload adjacent images
  useEffect(() => {
    const nextIndex = (currentIndex + 1) % SLIDES.length;
    const prevIndex = (currentIndex - 1 + SLIDES.length) % SLIDES.length;

    [nextIndex, prevIndex].forEach((index) => {
      const slide = SLIDES[index];
      if (!slide) return;

      const image = new window.Image();
      image.decoding = "async";
      image.src = slide.src;
    });
  }, [currentIndex]);

  // Autoplay
  useEffect(() => {
    const timer = setTimeout(() => {
      setCurrentIndex((prev) => (prev + 1) % SLIDES.length);
    }, AUTOPLAY_DELAY);

    return () => clearTimeout(timer);
  }, [currentIndex]);

  // Tooltip cleanup
  const clearTooltip = useCallback(() => {
    setShowTooltip(false);

    if (timeoutRef.current) {
      clearTimeout(timeoutRef.current);
      timeoutRef.current = null;
    }
  }, []);

  useEffect(() => {
    return () => {
      if (timeoutRef.current) {
        clearTimeout(timeoutRef.current);
      }
    };
  }, []);

  // Desktop tooltip
  const handleMouseMove = (e: React.MouseEvent<HTMLElement>) => {
    clearTooltip();

    const clientX = e.clientX;
    const clientY = e.clientY;

    timeoutRef.current = setTimeout(() => {
      if (!containerRef.current) return;

      const rect = containerRef.current.getBoundingClientRect();

      setMousePos({
        x: clientX - rect.left,
        y: clientY - rect.top,
      });

      setShowTooltip(true);
    }, 700);
  };

  // Native touch events
  useEffect(() => {
    const touchArea = touchAreaRef.current;
    if (!touchArea) return;

    const handleTouchStart = (e: TouchEvent) => {
      if (e.touches.length > 1) {
        isDragging.current = false;
        return;
      }

      const touch = e.touches[0];
      if (!touch) return;

      startX.current = touch.clientX;
      startY.current = touch.clientY;
      isDragging.current = true;
      suppressClick.current = false;

      clearTooltip();
    };

    const handleTouchMove = (e: TouchEvent) => {
      if (!isDragging.current) return;

      const touch = e.touches[0];
      if (!touch) return;

      const diffX = startX.current - touch.clientX;
      const diffY = startY.current - touch.clientY;

      // Prevent page scrolling only during horizontal swipes
      if (Math.abs(diffX) > Math.abs(diffY)) {
        if (e.cancelable) {
          e.preventDefault();
        }
      }
    };

    const handleTouchEnd = (e: TouchEvent) => {
      if (!isDragging.current) return;

      isDragging.current = false;

      const touch = e.changedTouches[0];
      if (!touch) return;

      const diffX = startX.current - touch.clientX;
      const diffY = startY.current - touch.clientY;

      if (
        Math.abs(diffX) > Math.abs(diffY) &&
        Math.abs(diffX) > SWIPE_THRESHOLD
      ) {
        suppressClick.current = true;

        if (diffX > 0) {
          nextSlide();
        } else {
          prevSlide();
        }

        // Reset click suppression shortly after the swipe
        window.setTimeout(() => {
          suppressClick.current = false;
        }, 400);
      }
    };

    const handleTouchCancel = () => {
      isDragging.current = false;
    };

    touchArea.addEventListener("touchstart", handleTouchStart, {
      passive: true,
    });

    touchArea.addEventListener("touchmove", handleTouchMove, {
      passive: false,
    });

    touchArea.addEventListener("touchend", handleTouchEnd, {
      passive: true,
    });

    touchArea.addEventListener("touchcancel", handleTouchCancel, {
      passive: true,
    });

    return () => {
      touchArea.removeEventListener("touchstart", handleTouchStart);
      touchArea.removeEventListener("touchmove", handleTouchMove);
      touchArea.removeEventListener("touchend", handleTouchEnd);
      touchArea.removeEventListener("touchcancel", handleTouchCancel);
    };
  }, [nextSlide, prevSlide, clearTooltip]);

  const handleLinkClick = (e: React.MouseEvent<HTMLAnchorElement>) => {
    if (suppressClick.current) {
      e.preventDefault();
      e.stopPropagation();
      suppressClick.current = false;
    }
  };

  const total = SLIDES.length;

  return (
    <section
      ref={containerRef}
      aria-label="اسلایدر اصلی سایت"
      aria-roledescription="carousel"
      dir="rtl"
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => {
        setIsHovered(false);
        clearTooltip();
      }}
      onMouseMove={handleMouseMove}
      className="
        relative
        w-full
        min-w-0
        overflow-hidden
        bg-[#FCF9F5]
        dark:bg-[#1A0F0C]
        shadow-md
        select-none
        h-[220px]
        sm:h-[280px]
        md:h-[350px]
        lg:h-[400px]
      "
      style={{ touchAction: "pan-y" }}
    >
      {/* Slides */}
      <div
        ref={touchAreaRef}
        className="relative w-full h-full overflow-hidden"
      >
        {SLIDES.map((slide, index) => {
          let offset = index - currentIndex;

          if (offset > total / 2) {
            offset -= total;
          } else if (offset < -total / 2) {
            offset += total;
          }

          const isCurrent = index === currentIndex;

          const slideStyle = {
            "--mobile-left": `${50 - offset * 88}%`,
            "--desktop-left": `${50 - offset * 100}%`,
          } as React.CSSProperties;

          return (
            <Link
              key={slide.id}
              href={slide.href}
              onClick={handleLinkClick}
              draggable={false}
              tabIndex={isCurrent ? 0 : -1}
              aria-hidden={!isCurrent}
              className="
                absolute
                top-0
                h-full
                w-[84%]
                md:w-full
                left-[var(--mobile-left)]
                md:left-[var(--desktop-left)]
                -translate-x-1/2
                overflow-hidden
                block
                transition-all
                duration-500
                ease-out
                will-change-[left]
                rounded-xl
                md:rounded-none
              "
              style={{
                ...slideStyle,
                zIndex: isCurrent ? 10 : 0,
                pointerEvents: isCurrent ? "auto" : "none",
              }}
            >
              <Image
                src={slide.src}
                alt={slide.alt}
                fill
                draggable={false}
                priority={index === 0}
                sizes="(max-width: 768px) 84vw, 100vw"
                className="
                  object-cover
                  mix-blend-multiply
                  pointer-events-none
                "
              />

              {/* Dark mode image brightness overlay */}
              <div
                aria-hidden="true"
                className="
                  absolute
                  inset-0
                  z-10
                  pointer-events-none
                  bg-transparent
                  dark:bg-black/20
                  transition-colors
                  duration-300
                "
              />
            </Link>
          );
        })}
      </div>

      {/* Desktop tooltip */}
      {showTooltip && (
        <div
          className="
            hidden md:block
            absolute
            z-50
            pointer-events-none
            bg-[#1A0F0C]/90
            dark:bg-[#FCF9F5]/95
            text-[#EAE0D5]
            dark:text-[#4A3022]
            text-xs
            font-bold
            px-4
            py-2
            rounded-xl
            shadow-lg
            whitespace-nowrap
          "
          style={{
            left: `${mousePos.x + 15}px`,
            top: `${mousePos.y + 15}px`,
          }}
        >
          {SLIDES[currentIndex]?.alt}
        </div>
      )}

      {/* Desktop navigation buttons */}
      <div
        className={`
          hidden md:flex
          absolute
          bottom-6
          right-6
          z-30
          items-center
          gap-3
          transition-all
          duration-300
          ease-in-out
          ${
            isHovered
              ? "opacity-100 translate-y-0 pointer-events-auto"
              : "opacity-0 translate-y-2 pointer-events-none"
          }
        `}
        onMouseEnter={clearTooltip}
        onMouseMove={(e) => {
          e.stopPropagation();
          clearTooltip();
        }}
      >
        <button
          type="button"
          onClick={prevSlide}
          aria-label="اسلاید قبلی"
          tabIndex={isHovered ? 0 : -1}
          className="
            cursor-pointer
            w-10 h-10
            rounded-full
            border
            flex items-center justify-center
            transition-all
            bg-white
            border-[#E3C3A4]
            text-[#C68E58]
            hover:bg-[#FCF9F5]
            dark:bg-[#231511]
            dark:border-[#5C3A21]
            dark:text-[#E3C3A4]
            dark:hover:bg-[#3c2317]
            shadow-sm
            hover:shadow-md
            active:scale-95
          "
        >
          <ArrowRight className="w-5 h-5" />
        </button>

        <button
          type="button"
          onClick={nextSlide}
          aria-label="اسلاید بعدی"
          tabIndex={isHovered ? 0 : -1}
          className="
            cursor-pointer
            w-10 h-10
            rounded-full
            border
            flex items-center justify-center
            transition-all
            bg-white
            border-[#E3C3A4]
            text-[#C68E58]
            hover:bg-[#FCF9F5]
            dark:bg-[#231511]
            dark:border-[#5C3A21]
            dark:text-[#E3C3A4]
            dark:hover:bg-[#3c2317]
            shadow-sm
            hover:shadow-md
            active:scale-95
          "
        >
          <ArrowLeft className="w-5 h-5" />
        </button>
      </div>

      {/* Desktop pagination indicators */}
      <div
        className={`
          hidden md:flex
          absolute
          bottom-6
          left-0
          right-0
          z-20
          justify-center
          gap-2
          transition-all
          duration-300
          ease-in-out
          ${
            isHovered
              ? "opacity-100 translate-y-0 pointer-events-auto"
              : "opacity-0 translate-y-2 pointer-events-none"
          }
        `}
      >
        {SLIDES.map((slide, idx) => (
          <button
            key={slide.id}
            type="button"
            onClick={() => setCurrentIndex(idx)}
            onMouseEnter={clearTooltip}
            tabIndex={isHovered ? 0 : -1}
            className={`
              cursor-pointer
              transition-all
              duration-300
              rounded-full
              pointer-events-auto
              ${
                idx === currentIndex
                  ? "w-8 h-2.5 bg-[#C68E58] dark:bg-[#BC7A46] shadow-sm"
                  : "w-2.5 h-2.5 bg-white/70 hover:bg-white dark:bg-[#E3C3A4]/40 dark:hover:bg-[#E3C3A4]/80"
              }
            `}
            aria-label={`رفتن به اسلاید ${idx + 1}`}
            aria-current={idx === currentIndex ? "true" : undefined}
          />
        ))}
      </div>
    </section>
  );
}
