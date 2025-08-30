function UO0(A) {
  switch (A) {
    case "localSettings":
      return {
        label: "Project settings (local)",
        description: `Saved in ${Z91("localSettings")}`,
        value: A
      };
    case "projectSettings":
      return {
        label: "Project settings",
        description: `Checked in at ${Z91("projectSettings")}`,
        value: A
      };
    case "userSettings":
      return {
        label: "User settings",
        description: "Saved in at ~/.claude/settings.json",
        value: A
      };
  }
}