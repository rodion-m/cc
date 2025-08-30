function fW(A) {
  let B = A.logger;
  let Q = A.logLevel ?? "off";
  if (!B) {
    return vQ6;
  }
  let Z = Ny2.get(B);
  if (Z && Z[0] === Q) {
    return Z[1];
  }
  let G = {
    error: zT1("error", B, Q),
    warn: zT1("warn", B, Q),
    info: zT1("info", B, Q),
    debug: zT1("debug", B, Q)
  };
  Ny2.set(B, [Q, G]);
  return G;
}