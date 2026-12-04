export const themeColors = {
  light: {
    background: "#F3F0E9",
    surface: "#FCFBF8",
    foreground: "#151A28",
    primary: "#0A5885",
    accent: "#AB370D",
  },
  dark: {
    background: "#0D0F17",
    surface: "#151923",
    foreground: "#F2EDE4",
    primary: "#20C2F3",
    accent: "#F9802F",
  },
} as const;

export type ThemeMode = keyof typeof themeColors;
