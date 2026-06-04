import { Check } from "lucide-react";
import { cn } from "@/lib/utils";
import type { JourneyStage } from "@/types";

const STAGES: JourneyStage[] = [
  "Lead",
  "Consultation",
  "Profile Verified",
  "Matching",
  "Meeting Scheduled",
  "Relationship Progressing",
];

export function JourneyTimeline({ current }: { current: JourneyStage }) {
  const currentIndex = STAGES.indexOf(current);

  return (
    <div className="py-4">
      <div className="flex flex-col sm:flex-row sm:items-center gap-2 sm:gap-0">
        {STAGES.map((stage, i) => {
          const done = i <= currentIndex;
          const active = i === currentIndex;
          return (
            <div key={stage} className="flex items-center flex-1 min-w-0">
              <div className="flex flex-col sm:flex-row items-start sm:items-center gap-2 flex-1">
                <div
                  className={cn(
                    "flex h-8 w-8 shrink-0 items-center justify-center rounded-full border-2 text-xs font-medium transition-colors",
                    done ? "border-[#c9a227] bg-[#c9a227] text-[#1a2744]" : "border-[#1a2744]/20 text-[#1a2744]/40",
                    active && "ring-2 ring-[#c9a227]/30"
                  )}
                >
                  {done ? <Check className="h-4 w-4" /> : i + 1}
                </div>
                <span className={cn("text-xs sm:text-sm truncate", active ? "font-semibold text-[#1a2744]" : "text-[#1a2744]/50")}>
                  {stage}
                </span>
              </div>
              {i < STAGES.length - 1 && (
                <div className={cn("hidden sm:block h-0.5 flex-1 mx-2", i < currentIndex ? "bg-[#c9a227]" : "bg-[#1a2744]/10")} />
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
}
