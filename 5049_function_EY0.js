function EY0(A) {
  if (A.installMethod !== undefined) {
    return A;
  }
  let B = "unknown";
  let Q = A.autoUpdates ?? true;
  switch (A.autoUpdaterStatus) {
    case "migrated":
      B = "local";
      break;
    case "installed":
      B = "native";
      break;
    case "disabled":
      Q = false;
      break;
    case "enabled":
    case "no_permissions":
    case "not_configured":
      B = "global";
      break;
    case undefined:
      break;
  }
  return {
    ...A,
    installMethod: B,
    autoUpdates: Q
  };
}