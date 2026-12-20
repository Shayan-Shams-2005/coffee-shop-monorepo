
"use client";

import { useState, useEffect } from "react";
import {
  Upload,
  X,
  Plus,
  Images,
  Eye,
  GripVertical,
  RefreshCw,
} from "lucide-react";
import { ProductFormData } from "../../types";

interface Props {
  formData: ProductFormData;
  setFormData: React.Dispatch<React.SetStateAction<ProductFormData>>;
}

export function ImageSection({ formData, setFormData }: Props) {
  const [previewImage, setPreviewImage] = useState<string | null>(null);
  const [mainImageBroken, setMainImageBroken] = useState(false);
  const [draggedIdx, setDraggedIdx] = useState<number | null>(null);
  const [dragOverIdx, setDragOverIdx] = useState<number | null>(null);

  const gallery = formData.gallery || [];
  const galleryCount = gallery.length;

  const hasMainImage =
    Boolean(formData.mainImage?.trim()) && !mainImageBroken;

  const totalImages = galleryCount + (hasMainImage ? 1 : 0);

  useEffect(() => {
    setMainImageBroken(false);

    const src = formData.mainImage?.trim();
    if (!src) return;

    let isMounted = true;
    const probe = new window.Image();

    probe.onerror = () => {
      if (isMounted) setMainImageBroken(true);
    };

    probe.src = src;

    return () => {
      isMounted = false;
    };
  }, [formData.mainImage]);

  useEffect(() => {
    if (!gallery.length) return;

    let isMounted = true;

    gallery.forEach((src, index) => {
      if (!src?.trim()) {
        if (isMounted) removeGalleryImage(index);
        return;
      }

      const probe = new window.Image();

      probe.onerror = () => {
        if (isMounted) removeGalleryImage(index);
      };

      probe.src = src;
    });

    return () => {
      isMounted = false;
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [formData.gallery]);

  const handleMainImageUpload = (
    e: React.ChangeEvent<HTMLInputElement>
  ) => {
    const file = e.target.files?.[0];

    if (file) {
      const imageUrl = URL.createObjectURL(file);

      setMainImageBroken(false);

      setFormData((prev) => ({
        ...prev,
        mainImage: imageUrl,
        mainImageFile: file,
      }));
    }

    e.target.value = "";
  };

  const handleGalleryUpload = (
    e: React.ChangeEvent<HTMLInputElement>
  ) => {
    const files = Array.from(e.target.files || []);

    if (files.length > 0) {
      const remainingSlots = Math.max(0, 9 - galleryCount);
      const filesToAdd = files.slice(0, remainingSlots);

      const newImageUrls = filesToAdd.map((file) =>
        URL.createObjectURL(file)
      );

      setFormData((prev) => ({
        ...prev,
        gallery: [...(prev.gallery || []), ...newImageUrls],
        galleryFiles: [...(prev.galleryFiles || []), ...filesToAdd],
      }));
    }

    e.target.value = "";
  };

  const handleGalleryImageReplace = (
    index: number,
    e: React.ChangeEvent<HTMLInputElement>
  ) => {
    const file = e.target.files?.[0];

    if (file) {
      const imageUrl = URL.createObjectURL(file);

      setFormData((prev) => {
        const newGallery = [...(prev.gallery || [])];
        const newGalleryFiles = [...(prev.galleryFiles || [])];

        newGallery[index] = imageUrl;
        newGalleryFiles[index] = file;

        return {
          ...prev,
          gallery: newGallery,
          galleryFiles: newGalleryFiles,
        };
      });
    }

    e.target.value = "";
  };

  const removeGalleryImage = (index: number) => {
    setFormData((prev) => {
      const newGallery = [...(prev.gallery || [])];
      const newGalleryFiles = [...(prev.galleryFiles || [])];

      newGallery.splice(index, 1);
      newGalleryFiles.splice(index, 1);

      return {
        ...prev,
        gallery: newGallery,
        galleryFiles: newGalleryFiles,
      };
    });
  };

  const handleDragStart = (
    e: React.DragEvent,
    index: number
  ) => {
    setDraggedIdx(index);
    e.dataTransfer.effectAllowed = "move";
    e.dataTransfer.setData("text/plain", String(index));
  };

  const handleDragOver = (
    e: React.DragEvent,
    index: number
  ) => {
    e.preventDefault();
    e.dataTransfer.dropEffect = "move";

    if (dragOverIdx !== index) {
      setDragOverIdx(index);
    }
  };

  const handleDrop = (
    e: React.DragEvent,
    targetIdx: number
  ) => {
    e.preventDefault();

    if (draggedIdx === null || draggedIdx === targetIdx) {
      setDraggedIdx(null);
      setDragOverIdx(null);
      return;
    }

    setFormData((prev) => {
      const newGallery = [...(prev.gallery || [])];
      const newGalleryFiles = [...(prev.galleryFiles || [])];

      // جابه‌جایی تصاویر داخل گالری
      if (draggedIdx >= 0 && targetIdx >= 0) {
        const [draggedItem] = newGallery.splice(draggedIdx, 1);

        if (draggedItem !== undefined) {
          newGallery.splice(targetIdx, 0, draggedItem);
        }

        const [draggedFileItem] = newGalleryFiles.splice(
          draggedIdx,
          1
        );

        if (draggedFileItem !== undefined) {
          newGalleryFiles.splice(targetIdx, 0, draggedFileItem);
        }

        return {
          ...prev,
          gallery: newGallery,
          galleryFiles: newGalleryFiles,
        };
      }

      // انتقال تصویر گالری به تصویر اصلی
      if (draggedIdx >= 0 && targetIdx === -1) {
        const draggedSrc = newGallery[draggedIdx];
        const draggedFile = newGalleryFiles[draggedIdx];

        if (!draggedSrc) return prev;

        const oldMainSrc = prev.mainImage;
        const oldMainFile = prev.mainImageFile;

        if (oldMainSrc?.trim()) {
          newGallery[draggedIdx] = oldMainSrc;
          newGalleryFiles[draggedIdx] = oldMainFile;
        } else {
          newGallery.splice(draggedIdx, 1);
          newGalleryFiles.splice(draggedIdx, 1);
        }

        return {
          ...prev,
          mainImage: draggedSrc,
          mainImageFile: draggedFile,
          gallery: newGallery,
          galleryFiles: newGalleryFiles,
        };
      }

      // انتقال تصویر اصلی به گالری
      if (draggedIdx === -1 && targetIdx >= 0) {
        if (!prev.mainImage?.trim()) return prev;

        const targetSrc = newGallery[targetIdx];
        const targetFile = newGalleryFiles[targetIdx];

        newGallery[targetIdx] = prev.mainImage;
        newGalleryFiles[targetIdx] = prev.mainImageFile;

        return {
          ...prev,
          mainImage: targetSrc,
          mainImageFile: targetFile,
          gallery: newGallery,
          galleryFiles: newGalleryFiles,
        };
      }

      return prev;
    });

    setDraggedIdx(null);
    setDragOverIdx(null);
  };

  const handleDragEnd = () => {
    setDraggedIdx(null);
    setDragOverIdx(null);
  };

  return (
    <>
      <section
        className="rounded-[1.75rem] border border-[#E3C3A4]/60 bg-white p-5 shadow-[0_4px_20px_rgba(198,142,88,0.04)] transition-colors dark:border-[#3c2317] dark:bg-[#221510] sm:p-6"
        dir="rtl"
      >
        {/* Header */}
        <div className="mb-6 flex items-center justify-between border-b border-[#E3C3A4]/50 pb-5 dark:border-[#3c2317]">
          <div className="flex items-center gap-3">
            <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#C68E58]/10 text-[#B47B48] dark:text-[#D6A16E]">
              <Images className="h-5 w-5" />
            </div>

            <div>
              <h2 className="text-base font-extrabold text-[#4A3022] dark:text-[#EAE0D5]">
                تصاویر محصول
              </h2>
              <p className="mt-1 text-[11px] text-[#9A8878] dark:text-[#A18B7B]">
                تصویر اصلی و تصاویر گالری محصول
              </p>
            </div>
          </div>

          <div className="flex flex-col items-center rounded-xl border border-[#E3C3A4]/50 bg-[#FCF9F5] px-3 py-2 dark:border-[#3c2317] dark:bg-[#231511]">
            <span
              className="text-sm font-extrabold tabular-nums text-[#A87547] dark:text-[#D6A16E]"
              dir="ltr"
            >
              {totalImages.toLocaleString("fa-IR")} / ۱۰
            </span>
            <span className="text-[10px] font-medium text-[#9A8878] dark:text-[#A18B7B]">
              تصویر
            </span>
          </div>
        </div>

        <div className="space-y-6">
          {/* Main image */}
          <div>
            <div className="mb-3 flex items-center justify-between">
              <label className="text-sm font-bold text-[#4A3022] dark:text-[#EAE0D5]">
                تصویر اصلی
              </label>

              <span className="rounded-lg bg-[#C68E58]/10 px-2.5 py-1 text-[10px] font-bold text-[#A87547] dark:text-[#D6A16E]">
                تصویر شاخص
              </span>
            </div>

            <div
              draggable={hasMainImage}
              onDragStart={(e) => handleDragStart(e, -1)}
              onDragOver={(e) => handleDragOver(e, -1)}
              onDrop={(e) => handleDrop(e, -1)}
              onDragEnd={handleDragEnd}
              className={`group relative flex h-48 items-center justify-center overflow-hidden rounded-2xl bg-[#FCF9F5] transition-all dark:bg-[#1A0F0C] sm:h-56 ${
                dragOverIdx === -1
                  ? "scale-[0.98] border-2 border-dashed border-[#C68E58] bg-[#C68E58]/5"
                  : "border-2 border-dashed border-[#E3C3A4]/80 dark:border-[#3c2317]"
              } ${draggedIdx === -1 ? "opacity-40" : ""} ${
                hasMainImage ? "cursor-grab active:cursor-grabbing" : ""
              }`}
            >
              {hasMainImage ? (
                <>
                  <img
                    src={formData.mainImage}
                    alt="تصویر اصلی محصول"
                    onError={() => setMainImageBroken(true)}
                    className="h-full w-full object-contain p-3"
                  />

                  <div className="absolute inset-0 flex items-center justify-center gap-3 bg-black/55 opacity-0 backdrop-blur-[2px] transition-opacity duration-200 group-hover:opacity-100">
                    <button
                      type="button"
                      onClick={() =>
                        setPreviewImage(formData.mainImage || null)
                      }
                      className="flex min-w-[75px] flex-col items-center gap-2 rounded-xl p-3 text-white transition-colors hover:bg-white/10 hover:text-[#E6B77F]"
                    >
                      <Eye className="h-6 w-6" />
                      <span className="text-xs font-bold">مشاهده</span>
                    </button>

                    <div className="h-10 w-px bg-white/25" />

                    <label className="flex min-w-[75px] cursor-pointer flex-col items-center gap-2 rounded-xl p-3 text-white transition-colors hover:bg-white/10 hover:text-[#E6B77F]">
                      <Upload className="h-6 w-6" />
                      <span className="text-xs font-bold">تغییر تصویر</span>
                      <input
                        type="file"
                        accept="image/*"
                        onChange={handleMainImageUpload}
                        className="hidden"
                      />
                    </label>
                  </div>

                  <div className="absolute right-3 top-3 flex items-center gap-1.5 rounded-lg bg-black/50 px-2.5 py-1.5 text-[10px] font-bold text-white backdrop-blur-sm">
                    <GripVertical className="h-3 w-3" />
                    قابل جابه‌جایی
                  </div>
                </>
              ) : (
                <label className="absolute inset-0 flex cursor-pointer flex-col items-center justify-center gap-3">
                  <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-[#C68E58]/10 text-[#B47B48] transition-transform group-hover:-translate-y-1 dark:text-[#D6A16E]">
                    <Upload className="h-7 w-7" />
                  </div>

                  <div className="text-center">
                    <p className="text-sm font-bold text-[#4A3022] transition-colors group-hover:text-[#B47B48] dark:text-[#EAE0D5]">
                      انتخاب تصویر اصلی
                    </p>
                    <p className="mt-1 text-[11px] text-[#9A8878] dark:text-[#A18B7B]">
                      برای آپلود کلیک کنید
                    </p>
                  </div>

                  <input
                    type="file"
                    accept="image/*"
                    onChange={handleMainImageUpload}
                    className="hidden"
                  />
                </label>
              )}
            </div>

            <p className="mt-2 text-[10px] text-[#A18B7B] dark:text-[#806C5E]">
              می‌توانید تصاویر گالری را با کشیدن روی این قسمت، به تصویر اصلی تبدیل کنید.
            </p>
          </div>

          {/* Gallery */}
          <div>
            <div className="mb-3 flex items-center justify-between">
              <div>
                <label className="text-sm font-bold text-[#4A3022] dark:text-[#EAE0D5]">
                  گالری تصاویر
                </label>
                <p className="mt-1 text-[10px] text-[#9A8878] dark:text-[#A18B7B]">
                  تصاویر تکمیلی محصول
                </p>
              </div>

              <span className="rounded-lg bg-[#FCF9F5] px-2.5 py-1.5 text-xs font-bold text-[#8C7A6B] dark:bg-[#231511] dark:text-[#B9A18F]">
                {galleryCount.toLocaleString("fa-IR")} تصویر
              </span>
            </div>

            <div className="grid grid-cols-3 gap-3">
              {gallery.map((img, i) => (
                <div
                  key={`${img}-${i}`}
                  draggable
                  onDragStart={(e) => handleDragStart(e, i)}
                  onDragOver={(e) => handleDragOver(e, i)}
                  onDrop={(e) => handleDrop(e, i)}
                  onDragEnd={handleDragEnd}
                  className={`group relative flex aspect-square items-center justify-center overflow-hidden rounded-2xl bg-[#FCF9F5] transition-all dark:bg-[#1A0F0C] ${
                    dragOverIdx === i
                      ? "scale-95 border-2 border-dashed border-[#C68E58] bg-[#C68E58]/10"
                      : "border border-[#E3C3A4]/60 dark:border-[#3c2317]"
                  } ${draggedIdx === i ? "opacity-40" : ""}`}
                >
                  <img
                    src={img}
                    alt={`تصویر گالری ${i + 1}`}
                    onError={() => removeGalleryImage(i)}
                    className="h-full w-full rounded-2xl object-cover"
                  />

                  <div className="absolute inset-0 flex items-center justify-center gap-2 rounded-2xl bg-black/55 opacity-0 backdrop-blur-[1px] transition-opacity duration-200 group-hover:opacity-100">
                    <button
                      type="button"
                      onClick={() => setPreviewImage(img)}
                      title="مشاهده تصویر"
                      className="rounded-lg p-2 text-white transition-colors hover:bg-white/15 hover:text-[#E6B77F]"
                    >
                      <Eye className="h-5 w-5" />
                    </button>

                    <label
                      title="جایگزینی تصویر"
                      className="relative cursor-pointer rounded-lg p-2 text-white transition-colors hover:bg-white/15 hover:text-[#E6B77F]"
                    >
                      <RefreshCw className="h-5 w-5" />
                      <input
                        type="file"
                        accept="image/*"
                        onChange={(e) =>
                          handleGalleryImageReplace(i, e)
                        }
                        className="hidden"
                      />
                    </label>
                  </div>

                  <div className="absolute bottom-2 right-2 flex h-6 min-w-6 items-center justify-center rounded-lg bg-black/55 px-1.5 text-[10px] font-bold text-white backdrop-blur-sm">
                    {i + 1}
                  </div>

                  <button
                    type="button"
                    onClick={() => removeGalleryImage(i)}
                    title="حذف تصویر"
                    className="absolute -right-1.5 -top-1.5 z-20 flex h-7 w-7 items-center justify-center rounded-full border-2 border-white bg-rose-500 text-white opacity-0 shadow-md transition-all hover:scale-110 hover:bg-rose-600 group-hover:opacity-100 dark:border-[#221510]"
                  >
                    <X className="h-3.5 w-3.5" />
                  </button>
                </div>
              ))}

              {galleryCount < 9 && (
                <label className="group relative flex aspect-square cursor-pointer flex-col items-center justify-center gap-2 overflow-hidden rounded-2xl border-2 border-dashed border-[#E3C3A4]/80 bg-[#FCF9F5] transition-all hover:border-[#C68E58] hover:bg-[#C68E58]/5 dark:border-[#3c2317] dark:bg-[#1A0F0C] dark:hover:border-[#C68E58]">
                  <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#C68E58]/10 text-[#B47B48] transition-transform group-hover:scale-110 dark:text-[#D6A16E]">
                    <Plus className="h-6 w-6" />
                  </div>

                  <span className="text-[10px] font-bold text-[#8C7A6B] transition-colors group-hover:text-[#B47B48] dark:text-[#A18B7B]">
                    افزودن تصویر
                  </span>

                  <input
                    type="file"
                    accept="image/*"
                    multiple
                    onChange={handleGalleryUpload}
                    className="hidden"
                  />
                </label>
              )}
            </div>

            {galleryCount === 0 && (
              <div className="mt-3 rounded-xl border border-dashed border-[#E3C3A4]/50 bg-[#FCF9F5] px-3 py-3 text-center dark:border-[#3c2317] dark:bg-[#1A0F0C]">
                <p className="text-[11px] text-[#9A8878] dark:text-[#A18B7B]">
                  هنوز تصویری به گالری اضافه نشده است.
                </p>
              </div>
            )}
          </div>
        </div>
      </section>

      {/* Image preview */}
      {previewImage && (
        <div
          className="fixed inset-0 z-[100] flex items-center justify-center bg-black/85 p-4 backdrop-blur-md animate-in fade-in duration-200"
          onClick={() => setPreviewImage(null)}
        >
          <div
            className="relative flex w-full max-w-5xl justify-center"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              type="button"
              onClick={() => setPreviewImage(null)}
              className="absolute -right-2 -top-14 z-10 flex h-10 w-10 items-center justify-center rounded-xl border border-white/10 bg-white/10 text-white transition-colors hover:bg-rose-500 sm:-right-12"
              title="بستن"
            >
              <X className="h-5 w-5" />
            </button>

            <img
              src={previewImage}
              alt="پیش‌نمایش تصویر محصول"
              className="max-h-[85vh] max-w-full rounded-2xl object-contain shadow-2xl"
            />
          </div>
        </div>
      )}
    </>
  );
}
