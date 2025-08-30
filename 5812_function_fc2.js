function fc2(A) {
  let B = A.logger;
  let Q = A.logLevel ?? "off";
  if (!B) {
    return NK6;
  }
  let Z = bc2.get(B);
  if (Z && Z[0] === Q) {
    return Z[1];
  }
  let G = {
    error: xS1("error", B, Q),
    warn: xS1("warn", B, Q),
    info: xS1("info", B, Q),
    debug: xS1("debug", B, Q)
  };
  bc2.set(B, [Q, G]);
  return G;
}