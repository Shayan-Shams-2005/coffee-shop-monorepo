
import { UsersRound } from "lucide-react";

interface Props {
  title?: string;
  description?: string;
}

export default function UsersHeader({
  title,
  description,
}: Props) {
  return (
    <div className="flex items-center gap-3">
      <div
        className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl text-white shadow-lg"
        style={{
          background: "linear-gradient(135deg, #8B72CE, #B09AE8)",
          boxShadow: "0 8px 20px rgba(139, 114, 206, 0.25)",
        }}
      >
        <UsersRound size={23} />
      </div>

      <div>
        <h2 className="text-xl font-black tracking-tight text-[#292D33] dark:text-[#F1E8DF]">
          {title ?? "تحلیل کاربران"}
        </h2>

        <p className="mt-1.5 text-xs text-[#8D8984] dark:text-[#AA9A8D]">
          {description ?? "بررسی وضعیت ثبت‌نام و فعالیت کاربران فروشگاه"}
        </p>
      </div>
    </div>
  );
}
