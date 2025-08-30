(RM7, qyB) => {
  var WD = _4();
  b5();
  HE();
  iY1();
  qyB.exports = WD.kem = WD.kem || {};
  var $yB = WD.jsbn.BigInteger;
  WD.kem.rsa = {};
  WD.kem.rsa.create = function (A, B) {
    B = B || {};
    var Q = B.prng || WD.random;
    var Z = {};
    Z.encrypt = function (G, Y) {
      var I = Math.ceil(G.n.bitLength() / 8);
      var W;
      do {
        W = new $yB(WD.util.bytesToHex(Q.getBytesSync(I)), 16).mod(G.n);
      } while (W.compareTo($yB.ONE) <= 0);
      W = WD.util.hexToBytes(W.toString(16));
      var J = I - W.length;
      if (J > 0) {
        W = WD.util.fillString(String.fromCharCode(0), J) + W;
      }
      var X = G.encrypt(W, "NONE");
      var F = A.generate(W, Y);
      return {
        encapsulation: X,
        key: F
      };
    };
    Z.decrypt = function (G, Y, I) {
      var W = G.decrypt(Y, "NONE");
      return A.generate(W, I);
    };
    return Z;
  };
  WD.kem.kdf1 = function (A, B) {
    wyB(this, A, 0, B || A.digestLength);
  };
  WD.kem.kdf2 = function (A, B) {
    wyB(this, A, 1, B || A.digestLength);
  };
  function wyB(A, B, Q, Z) {
    A.generate = function (G, Y) {
      var I = new WD.util.ByteBuffer();
      var W = Math.ceil(Y / Z) + Q;
      var J = new WD.util.ByteBuffer();
      for (var X = Q; X < W; ++X) {
        J.putInt32(X);
        B.start();
        B.update(G + J.getBytes());
        var F = B.digest();
        I.putBytes(F.getBytes(Z));
      }
      I.truncate(I.length() - Y);
      return I.getBytes();
    };
  }
}