function Cm() {
  let A = process.argv[1] || "";
  if (JQ() === "windows") {
    A = A.split(S_1.sep).join(P_1.sep);
  }
  if (A.includes("/build-ant/") || A.includes("/build-external/")) {
    return "development";
  }
  if (RK()) {
    return "native";
  }
  if (A.includes("/.local/bin/claude")) {
    return "native";
  }
  if (U_()) {
    return "npm-local";
  }
  if (["/usr/local/lib/node_modules", "/usr/lib/node_modules", "/opt/homebrew/lib/node_modules", "/opt/homebrew/bin", "/usr/local/bin", "/.nvm/versions/node/"].some(Q => A.includes(Q))) {
    return "npm-global";
  }
  if (A.includes("/npm/") || A.includes("/nvm/")) {
    return "npm-global";
  }
  return "unknown";
}