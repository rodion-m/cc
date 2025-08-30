async function BS5(A, B) {
  let {
    code: Q,
    stderr: Z
  } = await Q2("git", ["checkout", A]);
  if (Q !== 0) {
    x1(`Local checkout failed, trying to checkout from origin: ${Z}`);
    let G = await Q2("git", ["checkout", "-b", A, "--track", `origin/${A}`]);
    Q = G.code;
    Z = G.stderr;
    if (Q !== 0) {
      x1(`Remote checkout with -b failed, trying without -b: ${Z}`);
      let Y = await Q2("git", ["checkout", "--track", `origin/${A}`]);
      Q = Y.code;
      Z = Y.stderr;
    }
  }
  if (Q !== 0) {
    let G = new nY(`Failed to checkout branch '${A}': ${Z}`, o1.red(`Error: Failed to checkout branch '${A}': ${Z}
`));
    if (B) {
      await B(G);
      throw G;
    }
    await t9(1);
  }
}