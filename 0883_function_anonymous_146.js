yg0 => {
  Object.defineProperty(yg0, "__esModule", {
    value: true
  });
  function TGQ(A) {
    let B = {};
    let Q = 0;
    while (Q < A.length) {
      let Z = A.indexOf("=", Q);
      if (Z === -1) {
        break;
      }
      let G = A.indexOf(";", Q);
      if (G === -1) {
        G = A.length;
      } else if (G < Z) {
        Q = A.lastIndexOf(";", Z - 1) + 1;
        continue;
      }
      let Y = A.slice(Q, Z).trim();
      if (B[Y] === undefined) {
        let I = A.slice(Z + 1, G).trim();
        if (I.charCodeAt(0) === 34) {
          I = I.slice(1, -1);
        }
        try {
          B[Y] = I.indexOf("%") !== -1 ? decodeURIComponent(I) : I;
        } catch (W) {
          B[Y] = I;
        }
      }
      Q = G + 1;
    }
    return B;
  }
  yg0.parseCookie = TGQ;
}