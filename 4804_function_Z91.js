function Z91(A) {
  switch (A) {
    case "projectSettings":
      return Q91(".claude", "settings.json");
    case "localSettings":
      return Q91(".claude", "settings.local.json");
  }
}