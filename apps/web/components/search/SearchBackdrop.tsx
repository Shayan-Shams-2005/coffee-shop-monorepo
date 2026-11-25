
"use client";

import { useEffect, useState, type RefObject } from "react";
import { createPortal } from "react-dom";

type BackdropRects = {
  search: {
    top: number;
    left: number;
    width: number;
    height: number;
  };
  dropdown: {
    top: number;
    left: number;
    width: number;
    height: number;
  };
  viewport: {
    width: number;
    height: number;
  };
};

type SearchBackdropProps = {
  isOpen: boolean;
  searchBarRef: RefObject<HTMLFormElement | null>;
  dropdownRef: RefObject<HTMLDivElement | null>;
  onClose: () => void;
};

export function SearchBackdrop({
  isOpen,
  searchBarRef,
  dropdownRef,
  onClose,
}: SearchBackdropProps) {
  const [mounted, setMounted] = useState(false);
  const [backdropRects, setBackdropRects] =
    useState<BackdropRects | null>(null);

  useEffect(() => {
    setMounted(true);
  }, []);

  // Calculate exact search bar and dropdown dimensions
  useEffect(() => {
    if (!isOpen) {
      setBackdropRects(null);
      return;
    }

    const updateRects = () => {
      const searchBar = searchBarRef.current;
      const dropdown = dropdownRef.current;

      if (!searchBar || !dropdown) return;

      const searchRect = searchBar.getBoundingClientRect();
      const dropdownRect = dropdown.getBoundingClientRect();

      setBackdropRects({
        search: {
          top: searchRect.top,
          left: searchRect.left,
          width: searchRect.width,
          height: searchRect.height,
        },
        dropdown: {
          top: dropdownRect.top,
          left: dropdownRect.left,
          width: dropdownRect.width,
          height: dropdownRect.height,
        },
        viewport: {
          width: window.innerWidth,
          height: window.innerHeight,
        },
      });
    };

    const frameId = requestAnimationFrame(updateRects);

    window.addEventListener("resize", updateRects);
    window.addEventListener("scroll", updateRects, true);

    const resizeObserver = new ResizeObserver(updateRects);

    if (searchBarRef.current) {
      resizeObserver.observe(searchBarRef.current);
    }

    if (dropdownRef.current) {
      resizeObserver.observe(dropdownRef.current);
    }

    return () => {
      cancelAnimationFrame(frameId);
      window.removeEventListener("resize", updateRects);
      window.removeEventListener("scroll", updateRects, true);
      resizeObserver.disconnect();
    };
  }, [isOpen, searchBarRef, dropdownRef]);

  // Create an SVG mask with exact rounded shapes
  const maskSvg = backdropRects
    ? `
      <svg
        xmlns="http://www.w3.org/2000/svg"
        width="${backdropRects.viewport.width}"
        height="${backdropRects.viewport.height}"
        viewBox="0 0 ${backdropRects.viewport.width} ${backdropRects.viewport.height}"
      >
        <mask id="backdrop-mask">
          <rect
            width="100%"
            height="100%"
            fill="white"
          />

          <rect
            x="${backdropRects.dropdown.left}"
            y="${backdropRects.dropdown.top}"
            width="${backdropRects.dropdown.width}"
            height="${backdropRects.dropdown.height}"
            rx="22"
            ry="22"
            fill="black"
          />

          <rect
            x="${backdropRects.search.left}"
            y="${backdropRects.search.top}"
            width="${backdropRects.search.width}"
            height="${backdropRects.search.height}"
            rx="${backdropRects.search.height / 2}"
            ry="${backdropRects.search.height / 2}"
            fill="black"
          />
        </mask>

        <rect
          width="100%"
          height="100%"
          fill="white"
          mask="url(#backdrop-mask)"
        />
      </svg>
    `
    : "";

  const maskUrl = maskSvg
    ? `url("data:image/svg+xml,${encodeURIComponent(maskSvg)}")`
    : undefined;

  if (!mounted || !isOpen || !backdropRects) {
    return null;
  }

  return createPortal(
    <div
      role="presentation"
      aria-label="بستن جستجو"
      onClick={onClose}
      className="
        fixed
        inset-0
        z-[190]
        bg-black/20
        dark:bg-black/30
        animate-in
        fade-in
        duration-200
      "
      style={{
        maskImage: maskUrl,
        WebkitMaskImage: maskUrl,
        maskSize: "100% 100%",
        WebkitMaskSize: "100% 100%",
        maskRepeat: "no-repeat",
        WebkitMaskRepeat: "no-repeat",
      }}
    />,
    document.body
  );
}
