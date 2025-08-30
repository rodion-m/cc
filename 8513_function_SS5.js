function SS5(A) {
  let B = {
    exitOnCtrlC: A,
    onFlicker: (Q, Z) => {
      J1("tengu_flicker", {
        desiredHeight: Q,
        actualHeight: Z
      });
    }
  };
  if (!process.stdin.isTTY && !I9(false) && !process.argv.includes("mcp")) {
    if (process.platform !== "win32") {
      try {
        let Q = US5("/dev/tty", "r");
        B = {
          ...B,
          stdin: new CS5(Q)
        };
      } catch (Q) {
        w1(Q);
      }
    }
  }
  return B;
}