
import { RETURN_STATS_CONFIG } from "../constants";
import type { ReturnStats } from "../types";

interface ReturnsStatsProps {
  stats: ReturnStats;
}

export function ReturnsStats({ stats }: ReturnsStatsProps) {
  return (
    <section className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-4">
      {RETURN_STATS_CONFIG.map((item) => {
        const Icon = item.icon;
        const value = stats[item.id];

        return (
          <div
            key={item.id}
            className="
              relative overflow-hidden
              rounded-2xl
              p-5
              bg-[#FCF9F5] dark:bg-[#1A0F0C]
              border border-[#E3C3A4]/60 dark:border-[#3C2317]
              shadow-[0_4px_20px_rgba(198,142,88,0.04)]
              transition-all duration-300
              hover:-translate-y-1
              hover:shadow-[0_8px_24px_rgba(198,142,88,0.09)]
            "
          >
            <div className="flex items-center justify-between gap-3">
              <div>
                <p className="text-xs font-bold text-[#9A8878] dark:text-[#A99585]">
                  {item.title}
                </p>

                <p className="mt-3 text-3xl font-black tabular-nums text-[#4A3022] dark:text-[#F0E3D8]">
                  {value.toLocaleString("fa-IR")}
                </p>
              </div>

              <div
                className="w-12 h-12 shrink-0 rounded-2xl flex items-center justify-center"
                style={{
                  backgroundColor: item.lightBg,
                  color: item.color,
                }}
              >
                <Icon className="w-6 h-6" />
              </div>
            </div>

            <div
              className="absolute bottom-0 right-0 h-1 w-full opacity-70"
              style={{ backgroundColor: item.color }}
            />
          </div>
        );
      })}
    </section>
  );
}
