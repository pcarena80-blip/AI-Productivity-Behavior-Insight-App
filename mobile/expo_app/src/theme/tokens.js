export const colors = {
  background: "#F4EFE6",
  surface: "#FFFDF8",
  surfaceMuted: "#F8F2E8",
  ink: "#141414",
  muted: "#625F5A",
  subtleText: "#7D7871",
  moss: "#5B7B68",
  mossDark: "#2F6B4F",
  clay: "#D88159",
  claySoft: "#F3D8CB",
  sand: "#E9DCC9",
  sandDark: "#D6C4AB",
  border: "#E5DDD1",
  dark: "#111715",
  white: "#FFFFFF",
  infoSoft: "#E9EFEA",
  warningSoft: "#F8E6DC",
  dangerSoft: "#F7DEDE",
};

export const spacing = {
  xxs: 4,
  xs: 8,
  sm: 12,
  md: 16,
  lg: 20,
  xl: 24,
  x2: 32,
  x3: 40,
};

export const radii = {
  sm: 12,
  md: 16,
  lg: 20,
  xl: 24,
  x2: 30,
  pill: 999,
};

export const typography = {
  eyebrow: {
    fontSize: 12,
    lineHeight: 16,
    fontWeight: "700",
    letterSpacing: 1,
    textTransform: "uppercase",
  },
  pageTitle: {
    fontSize: 32,
    lineHeight: 38,
    fontWeight: "700",
  },
  heroValue: {
    fontSize: 50,
    lineHeight: 56,
    fontWeight: "700",
  },
  sectionTitle: {
    fontSize: 20,
    lineHeight: 26,
    fontWeight: "700",
  },
  cardTitle: {
    fontSize: 16,
    lineHeight: 22,
    fontWeight: "600",
  },
  body: {
    fontSize: 15,
    lineHeight: 22,
    fontWeight: "400",
  },
  bodyStrong: {
    fontSize: 15,
    lineHeight: 22,
    fontWeight: "600",
  },
  meta: {
    fontSize: 13,
    lineHeight: 18,
    fontWeight: "400",
  },
  button: {
    fontSize: 15,
    lineHeight: 20,
    fontWeight: "700",
  },
  metricValue: {
    fontSize: 28,
    lineHeight: 34,
    fontWeight: "700",
  },
  input: {
    fontSize: 16,
    lineHeight: 22,
    fontWeight: "400",
  },
};

export const borders = {
  width: 1,
  color: colors.border,
};

export const shadows = {
  card: {
    shadowColor: "#000000",
    shadowOpacity: 0.06,
    shadowRadius: 12,
    shadowOffset: { width: 0, height: 6 },
    elevation: 1,
  },
  emphasis: {
    shadowColor: "#000000",
    shadowOpacity: 0.14,
    shadowRadius: 16,
    shadowOffset: { width: 0, height: 8 },
    elevation: 3,
  },
};

export const touchTargets = {
  minimum: 44,
};

export const layout = {
  pagePadding: 20,
  tabBarPaddingBottom: 16,
};

export const toneColors = {
  positive: colors.mossDark,
  warning: colors.clay,
  neutral: colors.moss,
  info: colors.moss,
  danger: "#B95151",
};
