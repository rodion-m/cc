async function Xf6() {
  let A = dA.isRunningWithBun();
  let B = null;
  if (A) {
    B = await Q2("bun", ["pm", "bin", "-g"]);
  } else {
    B = await Q2("npm", ["-g", "config", "get", "prefix"]);
  }
  if (B.code !== 0) {
    w1(new Error(`Failed to check ${A ? "bun" : "npm"} permissions`));
    return null;
  }
  return B.stdout.trim();
}