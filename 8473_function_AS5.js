async function AS5(A) {
  let B = A ? ["fetch", "origin", `${A}:${A}`] : ["fetch", "origin"];
  let {
    code: Q,
    stderr: Z
  } = await Q2("git", B);
  if (Q !== 0) {
    if (A && Z.includes("refspec")) {
      x1(`Specific branch fetch failed, trying to fetch ref: ${A}`);
      let {
        code: G,
        stderr: Y
      } = await Q2("git", ["fetch", "origin", A]);
      if (G !== 0) {
        zA(`Warning: Failed to fetch from remote origin: ${Y}`);
      }
    } else {
      zA(`Warning: Failed to fetch from remote origin: ${Z}`);
    }
  }
}