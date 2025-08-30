function wo2() {
  try {
    if (RK()) {
      return process.execPath || "unknown";
    }
    return process.argv[1] || "unknown";
  } catch {
    return "unknown";
  }
}