export { defineThemes };

function defineThemes<Theme>(themes: { light: Theme; dark: Theme }) {
  return {
    themes,
    useTheme() {
      // The application shell is intentionally locked to Naive UI's dark
      // theme. Custom controls must use the same source of truth; following
      // the OS color preference here creates light cards inside the dark shell.
      return computed(() => themes.dark);
    },
  };
}
