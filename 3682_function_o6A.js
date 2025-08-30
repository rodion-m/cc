function o6A(A, B) {
  let Q = B.slice(0).sort((G, Y) => {
    let I = G.offset - Y.offset;
    if (I === 0) {
      return G.length - Y.length;
    }
    return I;
  });
  let Z = A.length;
  for (let G = Q.length - 1; G >= 0; G--) {
    let Y = Q[G];
    if (Y.offset + Y.length <= Z) {
      A = DH1(A, Y);
    } else {
      throw new Error("Overlapping edit");
    }
    Z = Y.offset;
  }
  return A;
}