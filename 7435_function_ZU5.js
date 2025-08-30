async function ZU5() {
  try {
    if (dA.terminal !== "Apple_Terminal") {
      return false;
    }
    let B = (await Q2("osascript", ["-e", "tell application \"Terminal\" to name of current settings of front window"])).stdout.trim();
    if (!B) {
      return false;
    }
    let Q = await Q2("defaults", ["export", "com.apple.Terminal", "-"]);
    if (Q.code !== 0) {
      return false;
    }
    let Y = PxB.default.parse(Q.stdout)?.["Window Settings"]?.[B];
    if (!Y) {
      return false;
    }
    return Y.Bell === false;
  } catch (A) {
    w1(A instanceof Error ? A : new Error(String(A)));
    return false;
  }
}