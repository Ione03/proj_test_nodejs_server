export interface Theme {
  id: string;
  name: string;
  icon: string;
}

export const themes: Theme[] = [
  { id: "default", name: "Indigo", icon: "🔵" },
  { id: "dark", name: "Dark", icon: "🌙" },
  { id: "emerald", name: "Emerald", icon: "🌿" },
  { id: "rose", name: "Rose", icon: "🌸" },
];

export const DEFAULT_THEME = "default";
