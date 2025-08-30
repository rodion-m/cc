(Z17, _e2) => {
  var NP6 = (A, B, Q) => {
    let Z = A.indexOf(B);
    if (Z === -1) {
      return A;
    }
    let G = B.length;
    let Y = 0;
    let I = "";
    do {
      I += A.substr(Y, Z - Y) + B + Q;
      Y = Z + G;
      Z = A.indexOf(B, Y);
    } while (Z !== -1);
    I += A.substr(Y);
    return I;
  };
  var LP6 = (A, B, Q, Z) => {
    let G = 0;
    let Y = "";
    do {
      let I = A[Z - 1] === "\r";
      Y += A.substr(G, (I ? Z - 1 : Z) - G) + B + (I ? `\r
` : `
`) + Q;
      G = Z + 1;
      Z = A.indexOf(`
`, G);
    } while (Z !== -1);
    Y += A.substr(G);
    return Y;
  };
  _e2.exports = {
    stringReplaceAll: NP6,
    stringEncaseCRLFWithFirstIndex: LP6
  };
}