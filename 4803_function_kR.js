function kR(A) {
  switch (A) {
    case "userSettings":
      return Q91(lz1(A), "settings.json");
    case "projectSettings":
    case "localSettings":
      return Q91(lz1(A), Z91(A));
    case "policySettings":
      return EI9();
    case "flagSettings":
      return Li1();
  }
}