A => new Promise((B, Q) => {
  A.on("exit", (Z, G) => {
    B({
      exitCode: Z,
      signal: G
    });
  });
  A.on("error", Z => {
    Q(Z);
  });
  if (A.stdin) {
    A.stdin.on("error", Z => {
      Q(Z);
    });
  }
})