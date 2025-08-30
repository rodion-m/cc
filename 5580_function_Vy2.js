A => {
  A = A.toLowerCase();
  if (A.includes("ios")) {
    return "iOS";
  }
  if (A === "android") {
    return "Android";
  }
  if (A === "darwin") {
    return "MacOS";
  }
  if (A === "win32") {
    return "Windows";
  }
  if (A === "freebsd") {
    return "FreeBSD";
  }
  if (A === "openbsd") {
    return "OpenBSD";
  }
  if (A === "linux") {
    return "Linux";
  }
  if (A) {
    return `Other:${A}`;
  }
  return "Unknown";
}