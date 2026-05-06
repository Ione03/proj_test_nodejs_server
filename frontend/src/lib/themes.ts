export interface Theme {
  id: string;
  name: string;
  icon: string;
  layout: "classic" | "sidebar" | "dashboard" | "minimal";
  description: string;
}

export const themes: Theme[] = [
  {
    id: "default",
    name: "Classic",
    icon: "🔵",
    layout: "classic",
    description: "Centered layout with top header",
  },
  {
    id: "dark",
    name: "Dark Sidebar",
    icon: "🌙",
    layout: "sidebar",
    description: "Dark theme with side navigation",
  },
  {
    id: "emerald",
    name: "Dashboard",
    icon: "🌿",
    layout: "dashboard",
    description: "Full-width dashboard with stat cards",
  },
  {
    id: "rose",
    name: "Minimal",
    icon: "🌸",
    layout: "minimal",
    description: "Clean floating card design",
  },
];

export const DEFAULT_THEME = "default";
