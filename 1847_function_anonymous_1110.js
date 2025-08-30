(Ww8, h12) => {
  var {
    maxNameValuePairSize: SI4,
    maxAttributeValueSize: jI4
  } = k12();
  var {
    isCTLExcludingHtab: yI4
  } = j40();
  var {
    collectASequenceOfCodePointsFast: Aq1
  } = gK();
  var kI4 = X1("node:assert");
  function _I4(A) {
    if (yI4(A)) {
      return null;
    }
    let B = "";
    let Q = "";
    let Z = "";
    let G = "";
    if (A.includes(";")) {
      let Y = {
        position: 0
      };
      B = Aq1(";", A, Y);
      Q = A.slice(Y.position);
    } else {
      B = A;
    }
    if (!B.includes("=")) {
      G = B;
    } else {
      let Y = {
        position: 0
      };
      Z = Aq1("=", B, Y);
      G = B.slice(Y.position + 1);
    }
    Z = Z.trim();
    G = G.trim();
    if (Z.length + G.length > SI4) {
      return null;
    }
    return {
      name: Z,
      value: G,
      ...Hs(Q)
    };
  }
  function Hs(A, B = {}) {
    if (A.length === 0) {
      return B;
    }
    kI4(A[0] === ";");
    A = A.slice(1);
    let Q = "";
    if (A.includes(";")) {
      Q = Aq1(";", A, {
        position: 0
      });
      A = A.slice(Q.length);
    } else {
      Q = A;
      A = "";
    }
    let Z = "";
    let G = "";
    if (Q.includes("=")) {
      let I = {
        position: 0
      };
      Z = Aq1("=", Q, I);
      G = Q.slice(I.position + 1);
    } else {
      Z = Q;
    }
    Z = Z.trim();
    G = G.trim();
    if (G.length > jI4) {
      return Hs(A, B);
    }
    let Y = Z.toLowerCase();
    if (Y === "expires") {
      let I = new Date(G);
      B.expires = I;
    } else if (Y === "max-age") {
      let I = G.charCodeAt(0);
      if ((I < 48 || I > 57) && G[0] !== "-") {
        return Hs(A, B);
      }
      if (!/^\d+$/.test(G)) {
        return Hs(A, B);
      }
      let W = Number(G);
      B.maxAge = W;
    } else if (Y === "domain") {
      let I = G;
      if (I[0] === ".") {
        I = I.slice(1);
      }
      I = I.toLowerCase();
      B.domain = I;
    } else if (Y === "path") {
      let I = "";
      if (G.length === 0 || G[0] !== "/") {
        I = "/";
      } else {
        I = G;
      }
      B.path = I;
    } else if (Y === "secure") {
      B.secure = true;
    } else if (Y === "httponly") {
      B.httpOnly = true;
    } else if (Y === "samesite") {
      let I = "Default";
      let W = G.toLowerCase();
      if (W.includes("none")) {
        I = "None";
      }
      if (W.includes("strict")) {
        I = "Strict";
      }
      if (W.includes("lax")) {
        I = "Lax";
      }
      B.sameSite = I;
    } else {
      B.unparsed ??= [];
      B.unparsed.push(`${Z}=${G}`);
    }
    return Hs(A, B);
  }
  h12.exports = {
    parseSetCookie: _I4,
    parseUnparsedAttributes: Hs
  };
}