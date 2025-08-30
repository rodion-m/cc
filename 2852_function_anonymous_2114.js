(UM7, bjB) => {
  var Cd = _4();
  HE();
  b5();
  var Xz5 = bjB.exports = Cd.pss = Cd.pss || {};
  Xz5.create = function (A) {
    if (arguments.length === 3) {
      A = {
        md: arguments[0],
        mgf: arguments[1],
        saltLength: arguments[2]
      };
    }
    var {
      md: B,
      mgf: Q
    } = A;
    var Z = B.digestLength;
    var G = A.salt || null;
    if (typeof G === "string") {
      G = Cd.util.createBuffer(G);
    }
    var Y;
    if ("saltLength" in A) {
      Y = A.saltLength;
    } else if (G !== null) {
      Y = G.length();
    } else {
      throw new Error("Salt length not specified or specific salt not given.");
    }
    if (G !== null && G.length() !== Y) {
      throw new Error("Given salt length does not match length of given salt.");
    }
    var I = A.prng || Cd.random;
    var W = {};
    W.encode = function (J, X) {
      var F;
      var V = X - 1;
      var K = Math.ceil(V / 8);
      var H = J.digest().getBytes();
      if (K < Z + Y + 2) {
        throw new Error("Message is too long to encrypt.");
      }
      var z;
      if (G === null) {
        z = I.getBytesSync(Y);
      } else {
        z = G.bytes();
      }
      var D = new Cd.util.ByteBuffer();
      D.fillWithByte(0, 8);
      D.putBytes(H);
      D.putBytes(z);
      B.start();
      B.update(D.getBytes());
      var C = B.digest().getBytes();
      var w = new Cd.util.ByteBuffer();
      w.fillWithByte(0, K - Y - Z - 2);
      w.putByte(1);
      w.putBytes(z);
      var L = w.getBytes();
      var N = K - Z - 1;
      var T = Q.generate(C, N);
      var M = "";
      for (F = 0; F < N; F++) {
        M += String.fromCharCode(L.charCodeAt(F) ^ T.charCodeAt(F));
      }
      var P = 65280 >> K * 8 - V & 255;
      M = String.fromCharCode(M.charCodeAt(0) & ~P) + M.substr(1);
      return M + C + String.fromCharCode(188);
    };
    W.verify = function (J, X, F) {
      var V;
      var K = F - 1;
      var H = Math.ceil(K / 8);
      X = X.substr(-H);
      if (H < Z + Y + 2) {
        throw new Error("Inconsistent parameters to PSS signature verification.");
      }
      if (X.charCodeAt(H - 1) !== 188) {
        throw new Error("Encoded message does not end in 0xBC.");
      }
      var z = H - Z - 1;
      var D = X.substr(0, z);
      var C = X.substr(z, Z);
      var w = 65280 >> H * 8 - K & 255;
      if ((D.charCodeAt(0) & w) !== 0) {
        throw new Error("Bits beyond keysize not zero as expected.");
      }
      var L = Q.generate(C, z);
      var N = "";
      for (V = 0; V < z; V++) {
        N += String.fromCharCode(D.charCodeAt(V) ^ L.charCodeAt(V));
      }
      N = String.fromCharCode(N.charCodeAt(0) & ~w) + N.substr(1);
      var T = H - Z - Y - 2;
      for (V = 0; V < T; V++) {
        if (N.charCodeAt(V) !== 0) {
          throw new Error("Leftmost octets not zero as expected");
        }
      }
      if (N.charCodeAt(T) !== 1) {
        throw new Error("Inconsistent PSS signature, 0x01 marker not found");
      }
      var M = N.substr(-Y);
      var P = new Cd.util.ByteBuffer();
      P.fillWithByte(0, 8);
      P.putBytes(J);
      P.putBytes(M);
      B.start();
      B.update(P.getBytes());
      var _ = B.digest().getBytes();
      return C === _;
    };
    return W;
  };
}