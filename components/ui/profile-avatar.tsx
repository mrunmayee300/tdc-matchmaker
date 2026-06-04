import { cn } from "@/lib/utils";
import { getInitials, getAvatarColors } from "@/lib/avatar";

interface ProfileAvatarProps {
  firstName: string;
  lastName: string;
  id?: string;
  size?: "sm" | "md" | "lg" | "xl";
  className?: string;
  showRing?: boolean;
}

const sizeClasses = {
  sm: "h-10 w-10 text-xs",
  md: "h-16 w-16 text-base",
  lg: "h-20 w-20 text-lg",
  xl: "h-24 w-24 text-xl",
};

export function ProfileAvatar({
  firstName,
  lastName,
  id = `${firstName}-${lastName}`,
  size = "md",
  className,
  showRing = false,
}: ProfileAvatarProps) {
  const initials = getInitials(firstName, lastName);
  const { background, color } = getAvatarColors(id);

  return (
    <div
      role="img"
      aria-label={`${firstName} ${lastName}`}
      className={cn(
        "relative flex shrink-0 items-center justify-center rounded-full font-semibold tracking-wide select-none",
        sizeClasses[size],
        showRing && "ring-2 ring-[#c9a227] ring-offset-2 ring-offset-white",
        className
      )}
      style={{ backgroundColor: background, color }}
    >
      <span className="font-serif">{initials}</span>
    </div>
  );
}
