function wz1(A) {
  switch (A) {
    case "userSettings":
      return "project, gitignored";
    case "projectSettings":
      return "project";
    case "localSettings":
      return "user";
    case "flagSettings":
      return "cli flag";
    case "policySettings":
      return "managed";
  }
}