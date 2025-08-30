function jS6(A, B, Q, Z) {
  let G = R1B[A];
  let Y = G(B);
  let I = T1B[A];
  for (let W of Y) {
    let {
      allowed: J,
      resolvedPath: X
    } = TS6(W, Q, Z, I);
    if (!J) {
      let F = Array.from(W91(Z));
      let V = LS6(F);
      return {
        valid: false,
        message: `${A} in '${X}' was blocked. For security, Claude Code may only ${SS6[A]} the allowed working directories for this session: ${V}.`,
        blockedPath: X
      };
    }
  }
  return {
    valid: true
  };
}