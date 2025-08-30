function TS6(A, B, Q, Z) {
  let G = RS6(A.replace(/^['"]|['"]$/g, ""));
  if (O1B.test(G)) {
    return OS6(G, B, Q, Z);
  }
  let Y = Gz0(G) ? G : Yz0(B, G);
  let {
    resolvedPath: I
  } = OK(M1(), Y);
  return {
    allowed: Iz0(I, Q, Z),
    resolvedPath: I
  };
}