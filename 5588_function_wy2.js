function wy2(A) {
  let B = 0;
  for (let G of A) {
    B += G.length;
  }
  let Q = new Uint8Array(B);
  let Z = 0;
  for (let G of A) {
    Q.set(G, Z);
    Z += G.length;
  }
  return Q;
}