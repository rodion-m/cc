function OS6(A, B, Q, Z) {
  if (A.includes("..")) {
    let W = Gz0(A) ? A : Yz0(B, A);
    let {
      resolvedPath: J
    } = OK(M1(), W);
    return {
      allowed: Iz0(J, Q, Z),
      resolvedPath: J
    };
  }
  let G = MS6(A);
  let Y = Gz0(G) ? G : Yz0(B, G);
  let {
    resolvedPath: I
  } = OK(M1(), Y);
  return {
    allowed: Iz0(I, Q, Z),
    resolvedPath: I
  };
}