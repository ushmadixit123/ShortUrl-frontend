import { createTheme } from "@mui/material/styles";

// Design tokens shared by light and dark mode (match the v2 design canvas)
const tokens = {
  light: {
    bg: "#F6F8FC",
    paper: "#FFFFFF",
    divider: "#E3E8F0",
    text: "#0B1B3A",
    muted: "#51617A",
    primary: "#2563EB",
    onPrimary: "#FFFFFF",
    surface: "#EEF3FF", // tinted background for active items, chips, icon tiles
    success: "#15803D",
    error: "#B91C1C",
  },
  dark: {
    bg: "#0B1220",
    paper: "#121B2E",
    divider: "#22304A",
    text: "#E8EEF9",
    muted: "#9FB0CC",
    primary: "#5B8DEF",
    onPrimary: "#0B1220",
    surface: "#16264A",
    success: "#4ADE80",
    error: "#F87171",
  },
};

const headingFont = '"Plus Jakarta Sans", Inter, system-ui, sans-serif';
const bodyFont = 'Inter, system-ui, -apple-system, "Segoe UI", sans-serif';

export const getTheme = (mode) => {
  const t = tokens[mode];

  return createTheme({
    palette: {
      mode,
      primary: { main: t.primary, contrastText: t.onPrimary },
      success: { main: t.success },
      error: { main: t.error },
      background: { default: t.bg, paper: t.paper },
      text: { primary: t.text, secondary: t.muted },
      divider: t.divider,
      action: { selected: t.surface },
    },
    shape: { borderRadius: 10 },
    typography: {
      fontFamily: bodyFont,
      h1: { fontFamily: headingFont, fontWeight: 800 },
      h2: { fontFamily: headingFont, fontWeight: 800 },
      h3: { fontFamily: headingFont, fontWeight: 800 },
      h4: { fontFamily: headingFont, fontWeight: 800 },
      h5: { fontFamily: headingFont, fontWeight: 800, fontSize: "1.5rem" },
      h6: { fontFamily: headingFont, fontWeight: 700, fontSize: "1rem" },
      button: { textTransform: "none", fontWeight: 600 },
    },
    components: {
      MuiButton: {
        defaultProps: { disableElevation: true },
        styleOverrides: { root: { minHeight: 44, paddingInline: 18 } },
      },
      MuiIconButton: {
        styleOverrides: { root: { minWidth: 44, minHeight: 44 } },
      },
      MuiPaper: { styleOverrides: { root: { backgroundImage: "none" } } },
      MuiCard: {
        styleOverrides: {
          root: {
            border: `1px solid ${t.divider}`,
            borderRadius: 14,
            boxShadow: "none",
          },
        },
      },
      MuiOutlinedInput: {
        styleOverrides: {
          root: { backgroundColor: t.bg, minHeight: 44 },
          notchedOutline: { borderColor: t.divider },
        },
      },
      MuiTableCell: {
        styleOverrides: {
          head: { fontWeight: 600, color: t.muted, backgroundColor: mode === "light" ? "#F8FAFC" : t.surface },
          root: { borderColor: t.divider },
        },
      },
      MuiChip: { styleOverrides: { root: { fontWeight: 600 } } },
    },
  });
};