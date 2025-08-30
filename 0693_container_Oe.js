class Oe {
  wslDistroName;
  constructor(A) {
    this.wslDistroName = A;
  }
  toLocalPath(A) {
    if (!A) {
      return A;
    }
    if (this.wslDistroName) {
      let B = A.match(/^\\\\wsl(?:\.localhost|\$)\\([^\\]+)(.*)$/);
      if (B && B[1] !== this.wslDistroName) {
        return A;
      }
    }
    try {
      return QBB("wslpath", ["-u", A], {
        encoding: "utf8",
        stdio: ["pipe", "pipe", "ignore"]
      }).trim();
    } catch {
      return A.replace(/\\/g, "/").replace(/^([A-Z]):/i, (B, Q) => `/mnt/${Q.toLowerCase()}`);
    }
  }
  toIDEPath(A) {
    if (!A) {
      return A;
    }
    try {
      return QBB("wslpath", ["-w", A], {
        encoding: "utf8",
        stdio: ["pipe", "pipe", "ignore"]
      }).trim();
    } catch {
      return A;
    }
  }
}