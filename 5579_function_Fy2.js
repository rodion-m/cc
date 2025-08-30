A => {
  if (A === "x32") {
    return "x32";
  }
  if (A === "x86_64" || A === "x64") {
    return "x64";
  }
  if (A === "arm") {
    return "arm";
  }
  if (A === "aarch64" || A === "arm64") {
    return "arm64";
  }
  if (A) {
    return `other:${A}`;
  }
  return "unknown";
}