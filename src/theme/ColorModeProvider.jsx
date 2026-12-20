import { createContext, useCallback, useContext, useEffect, useMemo, useState } from "react";
import { CssBaseline, ThemeProvider, useMediaQuery } from "@mui/material";
import { getTheme } from "./theme";

const STORAGE_KEY = "urlminify-theme";

const ColorModeContext = createContext({
  mode: "light",
  preference: "system",
  setPreference: () => {},
  toggleColorMode: () => {},
});

export const useColorMode = () => useContext(ColorModeContext);

// preference is "light", "dark" or "system"; mode is what is actually shown
const readStored = () => {
  try {
    const value = localStorage.getItem(STORAGE_KEY);
    return value === "light" || value === "dark" ? value : "system";
  } catch {
    return "system";
  }
};

export default function ColorModeProvider({ children }) {
  const prefersDark = useMediaQuery("(prefers-color-scheme: dark)");
  const [preference, setPreferenceState] = useState(readStored);
  const mode = preference === "system" ? (prefersDark ? "dark" : "light") : preference;

  const setPreference = useCallback((next) => {
    setPreferenceState(next);
    try {
      if (next === "system") localStorage.removeItem(STORAGE_KEY);
      else localStorage.setItem(STORAGE_KEY, next);
    } catch {
      /* storage unavailable: the choice lasts for this visit only */
    }
  }, []);

  const toggleColorMode = useCallback(
    () => setPreference(mode === "dark" ? "light" : "dark"),
    [mode, setPreference]
  );

  const theme = useMemo(() => getTheme(mode), [mode]);
  const value = useMemo(
    () => ({ mode, preference, setPreference, toggleColorMode }),
    [mode, preference, setPreference, toggleColorMode]
  );

  // Keep the browser UI colour in sync with the theme
  useEffect(() => {
    document
      .querySelector('meta[name="theme-color"]')
      ?.setAttribute("content", theme.palette.background.paper);
  }, [theme]);

  return (
    <ColorModeContext.Provider value={value}>
      <ThemeProvider theme={theme}>
        <CssBaseline />
        {children}
      </ThemeProvider>
    </ColorModeContext.Provider>
  );
}