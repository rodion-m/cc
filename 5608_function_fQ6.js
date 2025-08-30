async function* fQ6(A) {
  let B = new Uint8Array();
  for await (let Q of A) {
    if (Q == null) {
      continue;
    }
    let Z = Q instanceof ArrayBuffer ? new Uint8Array(Q) : typeof Q === "string" ? S71(Q) : Q;
    let G = new Uint8Array(B.length + Z.length);
    G.set(B);
    G.set(Z, B.length);
    B = G;
    let Y;
    while ((Y = qy2(B)) !== -1) {
      yield B.slice(0, Y);
      B = B.slice(Y);
    }
  }
  if (B.length > 0) {
    yield B;
  }
}