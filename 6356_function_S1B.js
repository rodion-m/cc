function S1B(A, B) {
  if (B.mode === "bypassPermissions") {
    return {
      behavior: "passthrough",
      message: "Bypass mode is handled in main permission flow"
    };
  }
  let Q = DV(A.command);
  for (let Z of Q) {
    let G = bS6(Z, B);
    if (G.behavior !== "passthrough") {
      return G;
    }
  }
  return {
    behavior: "passthrough",
    message: "No mode-specific validation required"
  };
}