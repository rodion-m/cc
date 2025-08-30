(A$8, caA) => {
  var l$1 = X1("node:assert");
  var w44 = new TextEncoder();
  var a41 = /^[!#$%&'*+\-.^_|~A-Za-z0-9]+$/;
  var q44 = /[\u000A\u000D\u0009\u0020]/;
  var N44 = /[\u0009\u000A\u000C\u000D\u0020]/g;
  var L44 = /^[\u0009\u0020-\u007E\u0080-\u00FF]+$/;
  function M44(A) {
    l$1(A.protocol === "data:");
    let B = gaA(A, true);
    B = B.slice(5);
    let Q = {
      position: 0
    };
    let Z = ha(",", B, Q);
    let G = Z.length;
    Z = j44(Z, true, true);
    if (Q.position >= B.length) {
      return "failure";
    }
    Q.position++;
    let Y = B.slice(G + 1);
    let I = uaA(Y);
    if (/;(\u0020){0,}base64$/i.test(Z)) {
      let J = daA(I);
      I = R44(J);
      if (I === "failure") {
        return "failure";
      }
      Z = Z.slice(0, -6);
      Z = Z.replace(/(\u0020)+$/, "");
      Z = Z.slice(0, -1);
    }
    if (Z.startsWith(";")) {
      Z = "text/plain" + Z;
    }
    let W = lQ0(Z);
    if (W === "failure") {
      W = lQ0("text/plain;charset=US-ASCII");
    }
    return {
      mimeType: W,
      body: I
    };
  }
  function gaA(A, B = false) {
    if (!B) {
      return A.href;
    }
    let Q = A.href;
    let Z = A.hash.length;
    let G = Z === 0 ? Q : Q.substring(0, Q.length - Z);
    if (!Z && Q.endsWith("#")) {
      return G.slice(0, -1);
    }
    return G;
  }
  function p$1(A, B, Q) {
    let Z = "";
    while (Q.position < B.length && A(B[Q.position])) {
      Z += B[Q.position];
      Q.position++;
    }
    return Z;
  }
  function ha(A, B, Q) {
    let Z = B.indexOf(A, Q.position);
    let G = Q.position;
    if (Z === -1) {
      Q.position = B.length;
      return B.slice(G);
    }
    Q.position = Z;
    return B.slice(G, Q.position);
  }
  function uaA(A) {
    let B = w44.encode(A);
    return O44(B);
  }
  function faA(A) {
    return A >= 48 && A <= 57 || A >= 65 && A <= 70 || A >= 97 && A <= 102;
  }
  function haA(A) {
    if (A >= 48 && A <= 57) {
      return A - 48;
    } else {
      return (A & 223) - 55;
    }
  }
  function O44(A) {
    let B = A.length;
    let Q = new Uint8Array(B);
    let Z = 0;
    for (let G = 0; G < B; ++G) {
      let Y = A[G];
      if (Y !== 37) {
        Q[Z++] = Y;
      } else if (Y === 37 && (!faA(A[G + 1]) || !faA(A[G + 2]))) {
        Q[Z++] = 37;
      } else {
        Q[Z++] = haA(A[G + 1]) << 4 | haA(A[G + 2]);
        G += 2;
      }
    }
    if (B === Z) {
      return Q;
    } else {
      return Q.subarray(0, Z);
    }
  }
  function lQ0(A) {
    A = c$1(A, true, true);
    let B = {
      position: 0
    };
    let Q = ha("/", A, B);
    if (Q.length === 0 || !a41.test(Q)) {
      return "failure";
    }
    if (B.position > A.length) {
      return "failure";
    }
    B.position++;
    let Z = ha(";", A, B);
    Z = c$1(Z, false, true);
    if (Z.length === 0 || !a41.test(Z)) {
      return "failure";
    }
    let G = Q.toLowerCase();
    let Y = Z.toLowerCase();
    let I = {
      type: G,
      subtype: Y,
      parameters: new Map(),
      essence: `${G}/${Y}`
    };
    while (B.position < A.length) {
      B.position++;
      p$1(X => q44.test(X), A, B);
      let W = p$1(X => X !== ";" && X !== "=", A, B);
      W = W.toLowerCase();
      if (B.position < A.length) {
        if (A[B.position] === ";") {
          continue;
        }
        B.position++;
      }
      if (B.position > A.length) {
        break;
      }
      let J = null;
      if (A[B.position] === "\"") {
        J = maA(A, B, true);
        ha(";", A, B);
      } else {
        J = ha(";", A, B);
        J = c$1(J, false, true);
        if (J.length === 0) {
          continue;
        }
      }
      if (W.length !== 0 && a41.test(W) && (J.length === 0 || L44.test(J)) && !I.parameters.has(W)) {
        I.parameters.set(W, J);
      }
    }
    return I;
  }
  function R44(A) {
    A = A.replace(N44, "");
    let B = A.length;
    if (B % 4 === 0) {
      if (A.charCodeAt(B - 1) === 61) {
        --B;
        if (A.charCodeAt(B - 1) === 61) {
          --B;
        }
      }
    }
    if (B % 4 === 1) {
      return "failure";
    }
    if (/[^+/0-9A-Za-z]/.test(A.length === B ? A : A.substring(0, B))) {
      return "failure";
    }
    let Q = Buffer.from(A, "base64");
    return new Uint8Array(Q.buffer, Q.byteOffset, Q.byteLength);
  }
  function maA(A, B, Q) {
    let Z = B.position;
    let G = "";
    l$1(A[B.position] === "\"");
    B.position++;
    while (true) {
      G += p$1(I => I !== "\"" && I !== "\\", A, B);
      if (B.position >= A.length) {
        break;
      }
      let Y = A[B.position];
      B.position++;
      if (Y === "\\") {
        if (B.position >= A.length) {
          G += "\\";
          break;
        }
        G += A[B.position];
        B.position++;
      } else {
        l$1(Y === "\"");
        break;
      }
    }
    if (Q) {
      return G;
    }
    return A.slice(Z, B.position);
  }
  function T44(A) {
    l$1(A !== "failure");
    let {
      parameters: B,
      essence: Q
    } = A;
    let Z = Q;
    for (let [G, Y] of B.entries()) {
      Z += ";";
      Z += G;
      Z += "=";
      if (!a41.test(Y)) {
        Y = Y.replace(/(\\|")/g, "\\$1");
        Y = "\"" + Y;
        Y += "\"";
      }
      Z += Y;
    }
    return Z;
  }
  function P44(A) {
    return A === 13 || A === 10 || A === 9 || A === 32;
  }
  function c$1(A, B = true, Q = true) {
    return pQ0(A, B, Q, P44);
  }
  function S44(A) {
    return A === 13 || A === 10 || A === 9 || A === 12 || A === 32;
  }
  function j44(A, B = true, Q = true) {
    return pQ0(A, B, Q, S44);
  }
  function pQ0(A, B, Q, Z) {
    let G = 0;
    let Y = A.length - 1;
    if (B) {
      while (G < A.length && Z(A.charCodeAt(G))) {
        G++;
      }
    }
    if (Q) {
      while (Y > 0 && Z(A.charCodeAt(Y))) {
        Y--;
      }
    }
    if (G === 0 && Y === A.length - 1) {
      return A;
    } else {
      return A.slice(G, Y + 1);
    }
  }
  function daA(A) {
    let B = A.length;
    if (B < 65535) {
      return String.fromCharCode.apply(null, A);
    }
    let Q = "";
    let Z = 0;
    let G = 65535;
    while (Z < B) {
      if (Z + G > B) {
        G = B - Z;
      }
      Q += String.fromCharCode.apply(null, A.subarray(Z, Z += G));
    }
    return Q;
  }
  function y44(A) {
    switch (A.essence) {
      case "application/ecmascript":
      case "application/javascript":
      case "application/x-ecmascript":
      case "application/x-javascript":
      case "text/ecmascript":
      case "text/javascript":
      case "text/javascript1.0":
      case "text/javascript1.1":
      case "text/javascript1.2":
      case "text/javascript1.3":
      case "text/javascript1.4":
      case "text/javascript1.5":
      case "text/jscript":
      case "text/livescript":
      case "text/x-ecmascript":
      case "text/x-javascript":
        return "text/javascript";
      case "application/json":
      case "text/json":
        return "application/json";
      case "image/svg+xml":
        return "image/svg+xml";
      case "text/xml":
      case "application/xml":
        return "application/xml";
    }
    if (A.subtype.endsWith("+json")) {
      return "application/json";
    }
    if (A.subtype.endsWith("+xml")) {
      return "application/xml";
    }
    return "";
  }
  caA.exports = {
    dataURLProcessor: M44,
    URLSerializer: gaA,
    collectASequenceOfCodePoints: p$1,
    collectASequenceOfCodePointsFast: ha,
    stringPercentDecode: uaA,
    parseMIMEType: lQ0,
    collectAnHTTPQuotedString: maA,
    serializeAMimeType: T44,
    removeChars: pQ0,
    removeHTTPWhitespace: c$1,
    minimizeSupportedMimeType: y44,
    HTTP_TOKEN_CODEPOINTS: a41,
    isomorphicDecode: daA
  };
}