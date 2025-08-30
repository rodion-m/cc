async function t9(A = 0, B = "other") {
  process.exitCode = A;
  Zf6();
  try {
    await R_1(B);
  } catch {}
  try {
    let Q = (async () => {
      try {
        await Promise.all(Array.from(cC0).map(Z => Z()));
      } catch {}
    })();
    await Promise.race([Q, new Promise((Z, G) => setTimeout(() => G(new Error("Cleanup timeout")), 2000))]);
    process.exit(A);
  } catch {
    process.exit(A);
  }
}