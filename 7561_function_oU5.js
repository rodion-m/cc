function oU5(A, B, Q = false) {
  if (A instanceof VN) {
    if (A.interrupted) {
      throw new FN(`Bash command interrupted for pattern "${B}": [Command interrupted]`);
    }
    let Y = RvB(A.stdout, A.stderr, Q);
    throw new FN(`Bash command failed for pattern "${B}": ${Y}`);
  }
  let Z = A instanceof Error ? A.message : String(A);
  let G = Q ? `[Error: ${Z}]` : `[Error]
${Z}`;
  throw new FN(G);
}