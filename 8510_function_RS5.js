function RS5(A) {
  try {
    let B = A.trim();
    let Q = B.startsWith("{") && B.endsWith("}");
    let Z;
    if (Q) {
      if (!S3(B)) {
        process.stderr.write(o1.red(`Error: Invalid JSON provided to --settings
`));
        process.exit(1);
      }
      Z = rT0("claude-settings", ".json");
      $S5(Z, B, "utf8");
    } else {
      let {
        resolvedPath: G
      } = OK(M1(), A);
      if (!OP0(G)) {
        process.stderr.write(o1.red(`Error: Settings file not found: ${G}
`));
        process.exit(1);
      }
      Z = G;
    }
    Ot0(Z);
    G91();
  } catch (B) {
    if (B instanceof Error) {
      w1(B);
    }
    process.stderr.write(o1.red(`Error processing settings: ${B instanceof Error ? B.message : String(B)}
`));
    process.exit(1);
  }
}