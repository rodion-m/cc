(ZM7, sSB) => {
  var jV = _4();
  t11();
  pM();
  b5();
  var QK5 = jV.pkcs5 = jV.pkcs5 || {};
  var FS;
  if (jV.util.isNodejs && !jV.options.usePureJavaScript) {
    FS = X1("crypto");
  }
  sSB.exports = jV.pbkdf2 = QK5.pbkdf2 = function (A, B, Q, Z, G, Y) {
    if (typeof G === "function") {
      Y = G;
      G = null;
    }
    if (jV.util.isNodejs && !jV.options.usePureJavaScript && FS.pbkdf2 && (G === null || typeof G !== "object") && (FS.pbkdf2Sync.length > 4 || !G || G === "sha1")) {
      if (typeof G !== "string") {
        G = "sha1";
      }
      A = Buffer.from(A, "binary");
      B = Buffer.from(B, "binary");
      if (!Y) {
        if (FS.pbkdf2Sync.length === 4) {
          return FS.pbkdf2Sync(A, B, Q, Z).toString("binary");
        }
        return FS.pbkdf2Sync(A, B, Q, Z, G).toString("binary");
      }
      if (FS.pbkdf2Sync.length === 4) {
        return FS.pbkdf2(A, B, Q, Z, function (N, T) {
          if (N) {
            return Y(N);
          }
          Y(null, T.toString("binary"));
        });
      }
      return FS.pbkdf2(A, B, Q, Z, G, function (N, T) {
        if (N) {
          return Y(N);
        }
        Y(null, T.toString("binary"));
      });
    }
    if (typeof G === "undefined" || G === null) {
      G = "sha1";
    }
    if (typeof G === "string") {
      if (!(G in jV.md.algorithms)) {
        throw new Error("Unknown hash algorithm: " + G);
      }
      G = jV.md[G].create();
    }
    var I = G.digestLength;
    if (Z > I * 4294967295) {
      var W = new Error("Derived key is too long.");
      if (Y) {
        return Y(W);
      }
      throw W;
    }
    var J = Math.ceil(Z / I);
    var X = Z - (J - 1) * I;
    var F = jV.hmac.create();
    F.start(G, A);
    var V = "";
    var K;
    var H;
    var z;
    if (!Y) {
      for (var D = 1; D <= J; ++D) {
        F.start(null, null);
        F.update(B);
        F.update(jV.util.int32ToBytes(D));
        K = z = F.digest().getBytes();
        for (var C = 2; C <= Q; ++C) {
          F.start(null, null);
          F.update(z);
          H = F.digest().getBytes();
          K = jV.util.xorBytes(K, H, I);
          z = H;
        }
        V += D < J ? K : K.substr(0, X);
      }
      return V;
    }
    var D = 1;
    var C;
    function w() {
      if (D > J) {
        return Y(null, V);
      }
      F.start(null, null);
      F.update(B);
      F.update(jV.util.int32ToBytes(D));
      K = z = F.digest().getBytes();
      C = 2;
      L();
    }
    function L() {
      if (C <= Q) {
        F.start(null, null);
        F.update(z);
        H = F.digest().getBytes();
        K = jV.util.xorBytes(K, H, I);
        z = H;
        ++C;
        return jV.util.setImmediate(L);
      }
      V += D < J ? K : K.substr(0, X);
      ++D;
      w();
    }
    w();
  };
}