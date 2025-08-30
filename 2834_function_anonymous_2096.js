(eL7, uSB) => {
  var XS = _4();
  pM();
  b5();
  var lV5 = uSB.exports = XS.hmac = XS.hmac || {};
  lV5.create = function () {
    var A = null;
    var B = null;
    var Q = null;
    var Z = null;
    var G = {};
    G.start = function (Y, I) {
      if (Y !== null) {
        if (typeof Y === "string") {
          Y = Y.toLowerCase();
          if (Y in XS.md.algorithms) {
            B = XS.md.algorithms[Y].create();
          } else {
            throw new Error("Unknown hash algorithm \"" + Y + "\"");
          }
        } else {
          B = Y;
        }
      }
      if (I === null) {
        I = A;
      } else {
        if (typeof I === "string") {
          I = XS.util.createBuffer(I);
        } else if (XS.util.isArray(I)) {
          var W = I;
          I = XS.util.createBuffer();
          for (var J = 0; J < W.length; ++J) {
            I.putByte(W[J]);
          }
        }
        var X = I.length();
        if (X > B.blockLength) {
          B.start();
          B.update(I.bytes());
          I = B.digest();
        }
        Q = XS.util.createBuffer();
        Z = XS.util.createBuffer();
        X = I.length();
        for (var J = 0; J < X; ++J) {
          var W = I.at(J);
          Q.putByte(W ^ 54);
          Z.putByte(W ^ 92);
        }
        if (X < B.blockLength) {
          var W = B.blockLength - X;
          for (var J = 0; J < W; ++J) {
            Q.putByte(54);
            Z.putByte(92);
          }
        }
        A = I;
        Q = Q.bytes();
        Z = Z.bytes();
      }
      B.start();
      B.update(Q);
    };
    G.update = function (Y) {
      B.update(Y);
    };
    G.getMac = function () {
      var Y = B.digest().bytes();
      B.start();
      B.update(Z);
      B.update(Y);
      return B.digest();
    };
    G.digest = G.getMac;
    return G;
  };
}