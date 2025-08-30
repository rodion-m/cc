(c_8, YT2) => {
  var {
    tokenChars: ae4
  } = Po();
  function se4(A) {
    let B = new Set();
    let Q = -1;
    let Z = -1;
    let G = 0;
    for (G; G < A.length; G++) {
      let I = A.charCodeAt(G);
      if (Z === -1 && ae4[I] === 1) {
        if (Q === -1) {
          Q = G;
        }
      } else if (G !== 0 && (I === 32 || I === 9)) {
        if (Z === -1 && Q !== -1) {
          Z = G;
        }
      } else if (I === 44) {
        if (Q === -1) {
          throw new SyntaxError(`Unexpected character at index ${G}`);
        }
        if (Z === -1) {
          Z = G;
        }
        let W = A.slice(Q, Z);
        if (B.has(W)) {
          throw new SyntaxError(`The "${W}" subprotocol is duplicated`);
        }
        B.add(W);
        Q = Z = -1;
      } else {
        throw new SyntaxError(`Unexpected character at index ${G}`);
      }
    }
    if (Q === -1 || Z !== -1) {
      throw new SyntaxError("Unexpected end of input");
    }
    let Y = A.slice(Q, G);
    if (B.has(Y)) {
      throw new SyntaxError(`The "${Y}" subprotocol is duplicated`);
    }
    B.add(Y);
    return B;
  }
  YT2.exports = {
    parse: se4
  };
}