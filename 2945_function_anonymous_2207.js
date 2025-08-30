NfB => {
  Object.defineProperty(NfB, "__esModule", {
    value: true
  });
  NfB.hyphenate = NfB.parse = undefined;
  function Cw5(A) {
    let B = [];
    let Q = 0;
    let Z = 0;
    let G = 0;
    let Y = 0;
    let I = 0;
    let W = null;
    while (Q < A.length) {
      switch (A.charCodeAt(Q++)) {
        case 40:
          Z++;
          break;
        case 41:
          Z--;
          break;
        case 39:
          if (G === 0) {
            G = 39;
          } else if (G === 39 && A.charCodeAt(Q - 1) !== 92) {
            G = 0;
          }
          break;
        case 34:
          if (G === 0) {
            G = 34;
          } else if (G === 34 && A.charCodeAt(Q - 1) !== 92) {
            G = 0;
          }
          break;
        case 58:
          if (!W && Z === 0 && G === 0) {
            W = qfB(A.substring(I, Q - 1).trim());
            Y = Q;
          }
          break;
        case 59:
          if (W && Y > 0 && Z === 0 && G === 0) {
            let X = A.substring(Y, Q - 1).trim();
            B.push(W, X);
            I = Q;
            Y = 0;
            W = null;
          }
          break;
      }
    }
    if (W && Y) {
      let J = A.slice(Y).trim();
      B.push(W, J);
    }
    return B;
  }
  NfB.parse = Cw5;
  function qfB(A) {
    return A.replace(/[a-z][A-Z]/g, B => {
      return B.charAt(0) + "-" + B.charAt(1);
    }).toLowerCase();
  }
  NfB.hyphenate = qfB;
}