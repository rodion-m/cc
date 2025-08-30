(FM7, EjB) => {
  var oM = _4();
  b5();
  HE();
  Q01();
  var UjB = EjB.exports = oM.pkcs1 = oM.pkcs1 || {};
  UjB.encode_rsa_oaep = function (A, B, Q) {
    var Z;
    var G;
    var Y;
    var I;
    if (typeof Q === "string") {
      Z = Q;
      G = arguments[3] || undefined;
      Y = arguments[4] || undefined;
    } else if (Q) {
      Z = Q.label || undefined;
      G = Q.seed || undefined;
      Y = Q.md || undefined;
      if (Q.mgf1 && Q.mgf1.md) {
        I = Q.mgf1.md;
      }
    }
    if (!Y) {
      Y = oM.md.sha1.create();
    } else {
      Y.start();
    }
    if (!I) {
      I = Y;
    }
    var W = Math.ceil(A.n.bitLength() / 8);
    var J = W - Y.digestLength * 2 - 2;
    if (B.length > J) {
      var X = new Error("RSAES-OAEP input message length is too long.");
      X.length = B.length;
      X.maxLength = J;
      throw X;
    }
    if (!Z) {
      Z = "";
    }
    Y.update(Z, "raw");
    var F = Y.digest();
    var V = "";
    var K = J - B.length;
    for (var H = 0; H < K; H++) {
      V += "\0";
    }
    var z = F.getBytes() + V + "" + B;
    if (!G) {
      G = oM.random.getBytes(Y.digestLength);
    } else if (G.length !== Y.digestLength) {
      var X = new Error("Invalid RSAES-OAEP seed. The seed length must match the digest length.");
      X.seedLength = G.length;
      X.digestLength = Y.digestLength;
      throw X;
    }
    var D = pb1(G, W - Y.digestLength - 1, I);
    var C = oM.util.xorBytes(z, D, z.length);
    var w = pb1(C, Y.digestLength, I);
    var L = oM.util.xorBytes(G, w, G.length);
    return "\0" + L + C;
  };
  UjB.decode_rsa_oaep = function (A, B, Q) {
    var Z;
    var G;
    var Y;
    if (typeof Q === "string") {
      Z = Q;
      G = arguments[3] || undefined;
    } else if (Q) {
      Z = Q.label || undefined;
      G = Q.md || undefined;
      if (Q.mgf1 && Q.mgf1.md) {
        Y = Q.mgf1.md;
      }
    }
    var I = Math.ceil(A.n.bitLength() / 8);
    if (B.length !== I) {
      var C = new Error("RSAES-OAEP encoded message length is invalid.");
      C.length = B.length;
      C.expectedLength = I;
      throw C;
    }
    if (G === undefined) {
      G = oM.md.sha1.create();
    } else {
      G.start();
    }
    if (!Y) {
      Y = G;
    }
    if (I < G.digestLength * 2 + 2) {
      throw new Error("RSAES-OAEP key is too short for the hash function.");
    }
    if (!Z) {
      Z = "";
    }
    G.update(Z, "raw");
    var W = G.digest().getBytes();
    var J = B.charAt(0);
    var X = B.substring(1, G.digestLength + 1);
    var F = B.substring(1 + G.digestLength);
    var V = pb1(F, G.digestLength, Y);
    var K = oM.util.xorBytes(X, V, X.length);
    var H = pb1(K, I - G.digestLength - 1, Y);
    var z = oM.util.xorBytes(F, H, F.length);
    var D = z.substring(0, G.digestLength);
    var C = J !== "\0";
    for (var w = 0; w < G.digestLength; ++w) {
      C |= W.charAt(w) !== D.charAt(w);
    }
    var L = 1;
    var N = G.digestLength;
    for (var T = G.digestLength; T < z.length; T++) {
      var M = z.charCodeAt(T);
      var P = M & 1 ^ 1;
      var _ = L ? 65534 : 0;
      C |= M & _;
      L = L & P;
      N += L;
    }
    if (C || z.charCodeAt(N) !== 1) {
      throw new Error("Invalid RSAES-OAEP padding.");
    }
    return z.substring(N + 1);
  };
  function pb1(A, B, Q) {
    if (!Q) {
      Q = oM.md.sha1.create();
    }
    var Z = "";
    var G = Math.ceil(B / Q.digestLength);
    for (var Y = 0; Y < G; ++Y) {
      var I = String.fromCharCode(Y >> 24 & 255, Y >> 16 & 255, Y >> 8 & 255, Y & 255);
      Q.start();
      Q.update(A + I);
      Z += Q.digest().getBytes();
    }
    return Z.substring(0, B);
  }
}