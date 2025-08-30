() => {
  if (process.platform !== "linux") {
    return;
  }
  try {
    let A = M1().readFileSync("/proc/version", {
      encoding: "utf8"
    });
    let B = A.match(/WSL(\d+)/i);
    if (B && B[1]) {
      return B[1];
    }
    if (A.toLowerCase().includes("microsoft")) {
      return "1";
    }
    return;
  } catch (A) {
    w1(A instanceof Error ? A : new Error(String(A)));
    return;
  }
}