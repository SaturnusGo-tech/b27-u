const THEME_STORAGE_KEY = "sova.interface.theme";
const FALLBACK_THEME = "light";

bootstrapTheme();

function bootstrapTheme(): void {
  try {
    const storedTheme = window.localStorage.getItem(THEME_STORAGE_KEY);
    const theme =
      storedTheme === "light" ||
      storedTheme === "dark" ||
      storedTheme === "system"
        ? storedTheme
        : FALLBACK_THEME;
    const resolvedTheme =
      theme === "system"
        ? window.matchMedia("(prefers-color-scheme: dark)").matches
          ? "dark"
          : "light"
        : theme;

    applyTheme(resolvedTheme);
  } catch {
    applyTheme(FALLBACK_THEME);
  }
}

function applyTheme(theme: "light" | "dark"): void {
  document.documentElement.dataset.sovaTheme = theme;
  document.documentElement.style.colorScheme = theme;
}
