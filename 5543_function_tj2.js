function tj2({
  permissionModeCli: A,
  dangerouslySkipPermissions: B
}) {
  let Q = g2() || {};
  let Z = iN2("tengu_disable_bypass_permissions_mode");
  let G = Q.permissions?.disableBypassPermissionsMode === "disable";
  let Y = Z || G;
  let I = [];
  if (B) {
    I.push("bypassPermissions");
  }
  if (A) {
    I.push(EXA(A));
  }
  if (Q.permissions?.defaultMode) {
    I.push(Q.permissions.defaultMode);
  }
  for (let W of I) {
    if (W === "bypassPermissions" && Y) {
      if (Z) {
        zA("bypassPermissions mode is disabled by Statsig gate");
      } else {
        zA("bypassPermissions mode is disabled by settings");
      }
      continue;
    } else {
      return W;
    }
  }
  return "default";
}