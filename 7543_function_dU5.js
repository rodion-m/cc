async function dU5() {
  let A = await me();
  let B = [];
  let {
    errors: Q
  } = ky();
  if (Q.length > 0) {
    let G = Array.from(new Set(Q.map(Y => Y.file))).join(", ");
    B.push({
      label: `Found invalid settings files: ${G}. They will be ignored.`,
      type: "error"
    });
  }
  if (A.multipleInstallations.length > 1) {
    B.push({
      label: `Multiple installations detected (${A.multipleInstallations.length} found)`,
      type: "error"
    });
  }
  A.warnings.forEach(Z => {
    B.push({
      label: Z.issue,
      type: "error"
    });
  });
  if (A.hasUpdatePermissions === false) {
    B.push({
      label: "No write permissions for auto-updates (requires sudo)",
      type: "error"
    });
  }
  if (A.configInstallMethod !== "not set") {
    let G = {
      "npm-local": "local",
      "npm-global": "global",
      native: "native",
      development: "development",
      unknown: "unknown"
    }[A.installationType];
    if (G && G !== A.configInstallMethod) {
      B.push({
        label: `Config mismatch: running ${A.installationType} but config says ${A.configInstallMethod}`,
        type: "error"
      });
    }
  }
  if (B.length === 0) {
    return null;
  }
  return {
    title: "System Diagnostics",
    command: "/doctor",
    items: B
  };
}