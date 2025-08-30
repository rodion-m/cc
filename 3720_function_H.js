static #H(A, B, Q = false) {
    let Z = false;
    let G = "";
    let Y = false;
    for (let I = 0; I < A.length; I++) {
      let W = A.charAt(I);
      if (Z) {
        Z = false;
        G += (uB9.has(W) ? "\\" : "") + W;
        continue;
      }
      if (W === "\\") {
        if (I === A.length - 1) {
          G += "\\\\";
        } else {
          Z = true;
        }
        continue;
      }
      if (W === "[") {
        let [J, X, F, V] = u5A(A, I);
        if (F) {
          G += J;
          Y = Y || X;
          I += F - 1;
          B = B || V;
          continue;
        }
      }
      if (W === "*") {
        if (Q && A === "*") {
          G += c5A;
        } else {
          G += d5A;
        }
        B = true;
        continue;
      }
      if (W === "?") {
        G += vs1;
        B = true;
        continue;
      }
      G += mB9(W);
    }
    return [G, z$(A), !!B, Y];
  }