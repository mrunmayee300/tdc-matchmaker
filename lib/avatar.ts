/** Brand-aligned avatar palette for initials */
const PALETTES = [
  { bg: "#1a2744", fg: "#faf8f5" },
  { bg: "#243456", fg: "#faf8f5" },
  { bg: "#2d4a6f", fg: "#faf8f5" },
  { bg: "#8a7018", fg: "#faf8f5" },
  { bg: "#5c4d2e", fg: "#faf8f5" },
  { bg: "#3d5a4a", fg: "#faf8f5" },
] as const;

export function getInitials(firstName: string, lastName: string): string {
  const f = firstName?.trim().charAt(0) ?? "";
  const l = lastName?.trim().charAt(0) ?? "";
  return `${f}${l}`.toUpperCase() || "?";
}

export function getAvatarColors(seed: string): { background: string; color: string } {
  let hash = 0;
  for (let i = 0; i < seed.length; i++) {
    hash = seed.charCodeAt(i) + ((hash << 5) - hash);
  }
  const palette = PALETTES[Math.abs(hash) % PALETTES.length];
  return { background: palette.bg, color: palette.fg };
}
