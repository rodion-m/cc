function QcB(A) {
  switch (A.mode) {
    case "default":
      return "acceptEdits";
    case "acceptEdits":
      return "plan";
    case "plan":
      if (A.isBypassPermissionsModeAvailable) {
        return "bypassPermissions";
      } else {
        return "default";
      }
    case "bypassPermissions":
      return "default";
  }
}