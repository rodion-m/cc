h7B => {
  Object.defineProperty(h7B, "__esModule", {
    value: true
  });
  h7B.createConstMap = undefined;
  function mm6(A) {
    let B = {};
    let Q = A.length;
    for (let Z = 0; Z < Q; Z++) {
      let G = A[Z];
      if (G) {
        B[String(G).toUpperCase().replace(/[-.]/g, "_")] = G;
      }
    }
    return B;
  }
  h7B.createConstMap = mm6;
}