() => {
  try {
    if (process.platform === "darwin") {
      return "macos";
    }
    if (process.platform === "win32") {
      return "windows";
    }
    if (process.platform === "linux") {
      try {
        let A = M1().readFileSync("/proc/version", {
          encoding: "utf8"
        });
        if (A.toLowerCase().includes("microsoft") || A.toLowerCase().includes("wsl")) {
          return "wsl";
        }
      } catch (A) {
        w1(A instanceof Error ? A : new Error(String(A)));
      }
      return "linux";
    }
    return "unknown";
  } catch (A) {
    w1(A instanceof Error ? A : new Error(String(A)));
    return "unknown";
  }
}