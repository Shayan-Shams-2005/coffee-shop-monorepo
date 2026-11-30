
"use client";

import Image from "next/image";

interface AnnouncementBannerProps {
  imageSrc: string;
  mobileImageSrc?: string;
  href?: string;
  alt?: string;
}

export function AnnouncementBanner({
  imageSrc,
  mobileImageSrc,
  href,
  alt = "بنر تبلیغاتی نئو کافه",
}: AnnouncementBannerProps) {
  const bannerContent = (
<div className="fixed top-0 left-0 z-[120] h-16 w-full overflow-hidden bg-[#1A1412] lg:h-15">      {/* Desktop Banner */}
      <Image
        src={imageSrc}
        alt={alt}
        fill
        priority
        unoptimized
        sizes="100vw"
        className={`${
          mobileImageSrc ? "hidden lg:block" : "block"
        } object-fill`}
      />

      {/* Mobile Banner */}
      {mobileImageSrc && (
        <Image
          src={mobileImageSrc}
          alt={alt}
          fill
          priority
          unoptimized
          sizes="100vw"
          className="object-fill lg:hidden"
        />
      )}
    </div>
  );

  if (href) {
    return (
      <a href={href} aria-label={alt} className="block">
        {bannerContent}
      </a>
    );
  }

  return bannerContent;
}
