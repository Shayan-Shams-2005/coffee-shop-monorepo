
import Image from "next/image";
import Link from "next/link";

// ==========================================
// Types
// ==========================================
export interface BannerData {
  id: string | number;
  href: string;
  imageUrl?: string;
  alt?: string;
}

interface AdBannersProps {
  banners: BannerData[];
}

// ==========================================
// Grid classes
// ==========================================
const getGridClasses = (count: number) => {
  switch (count) {
    case 1:
      return "grid-cols-1";
    case 2:
      return "grid-cols-1 md:grid-cols-2";
    case 3:
      return "grid-cols-1 sm:grid-cols-3";
    case 4:
    default:
      return "grid-cols-2 lg:grid-cols-4";
  }
};

// ==========================================
// Aspect ratio
// ==========================================
const getAspectRatio = (count: number) => {
  switch (count) {
    case 1:
      return "21 / 6";
    case 2:
      return "16 / 7";
    case 3:
      return "16 / 9";
    case 4:
    default:
      return "4 / 3";
  }
};

// ==========================================
// Main component
// ==========================================
export function AdBanners({ banners }: AdBannersProps) {
  if (!banners?.length) return null;

  const gridClasses = getGridClasses(banners.length);
  const aspectRatio = getAspectRatio(banners.length);

  return (
    <section
      className="my-10 mx-auto w-full max-w-[1440px] px-4 sm:px-6"
      aria-label="بنرهای تبلیغاتی"
    >
      <div className={`grid w-full min-w-0 gap-4 md:gap-5 ${gridClasses}`}>
        {banners.map((banner, index) => {
          const testImagePath = `/banners/${(index % 5) + 1}.jpg`;
          const finalImageSrc = banner.imageUrl || testImagePath;

          return (
            <Link
              href={banner.href}
              key={banner.id}
              style={{ aspectRatio }}
              className="
                relative block min-w-0 w-full
                overflow-hidden
                rounded-[16px] lg:rounded-[20px]
                transition-all duration-300
                hover:z-10 hover:scale-[1.01] hover:shadow-lg
                focus:outline-none focus:ring-2 focus:ring-[#C68E58]
                bg-gradient-to-br
                from-[#FFFDFB] to-[#FCF9F5]
                dark:from-[#D4C5B0] dark:to-[#C6B59D]
              "
              aria-label={banner.alt || "مشاهده پیشنهاد ویژه"}
            >
              <Image
                src={finalImageSrc}
                alt={banner.alt || "بنر تبلیغاتی"}
                fill
                sizes={
                  banners.length === 1
                    ? "100vw"
                    : banners.length === 2
                      ? "(max-width: 768px) 100vw, 50vw"
                      : banners.length === 3
                        ? "(max-width: 640px) 100vw, 33vw"
                        : "(max-width: 1024px) 50vw, 25vw"
                }
                className="object-cover mix-blend-multiply"
                priority={index === 0 && banners.length <= 2}
              />
            </Link>
          );
        })}
      </div>
    </section>
  );
}
