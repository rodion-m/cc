(A, B) => {
  let Q = Object.getOwnPropertyDescriptors(A);
  let Z = {};
  Q21(Q, (G, Y) => {
    let I;
    if ((I = B(G, Y, A)) !== false) {
      Z[Y] = I || G;
    }
  });
  Object.defineProperties(A, Z);
}