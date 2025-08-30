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