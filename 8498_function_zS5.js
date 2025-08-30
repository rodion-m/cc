async function zS5() {
  let {
    stdout: A
  } = await P3("which", ["-a", "claude"], {
    cwd: M1().cwd()
  });
  if (!A) {
    return;
  }
  let B = A.trim().split(`
`).filter(Boolean);
  let Q = M1();
  for (let Z of B) {
    if (Z.includes("node_modules") || Z.includes("npm")) {
      try {
        Q.unlinkSync(Z);
        x1(`Removed stale npm claude command at ${Z}`);
      } catch {}
    }
  }
}