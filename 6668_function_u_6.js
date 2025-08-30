function u_6(A) {
  let B = fZ1.homedir();
  let Q = [];
  let Z = kD0[A.toLowerCase()];
  if (!Z) {
    return Q;
  }
  let G = process.env.APPDATA || oZ.join(B, "AppData", "Roaming");
  let Y = process.env.LOCALAPPDATA || oZ.join(B, "AppData", "Local");
  switch (fZ1.platform()) {
    case "darwin":
      Q.push(oZ.join(B, "Library", "Application Support", "JetBrains"), oZ.join(B, "Library", "Application Support"));
      if (A.toLowerCase() === "androidstudio") {
        Q.push(oZ.join(B, "Library", "Application Support", "Google"));
      }
      break;
    case "win32":
      Q.push(oZ.join(G, "JetBrains"), oZ.join(Y, "JetBrains"), oZ.join(G));
      if (A.toLowerCase() === "androidstudio") {
        Q.push(oZ.join(Y, "Google"));
      }
      break;
    case "linux":
      Q.push(oZ.join(B, ".config", "JetBrains"), oZ.join(B, ".local", "share", "JetBrains"));
      for (let I of Z) {
        Q.push(oZ.join(B, "." + I));
      }
      if (A.toLowerCase() === "androidstudio") {
        Q.push(oZ.join(B, ".config", "Google"));
      }
      break;
    default:
      break;
  }
  return Q;
}