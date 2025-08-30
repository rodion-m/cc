(_o5, Rr0) => {
  var ko5 = X1("fs");
  var FK1;
  if (process.platform === "win32" || global.TESTING_WINDOWS) {
    FK1 = wr0();
  } else {
    FK1 = Or0();
  }
  Rr0.exports = xp1;
  xp1.sync = JvQ;
  function xp1(A, B, Q) {
    if (typeof B === "function") {
      Q = B;
      B = {};
    }
    if (!Q) {
      if (typeof Promise !== "function") {
        throw new TypeError("callback not provided");
      }
      return new Promise(function (Z, G) {
        xp1(A, B || {}, function (Y, I) {
          if (Y) {
            G(Y);
          } else {
            Z(I);
          }
        });
      });
    }
    FK1(A, B || {}, function (Z, G) {
      if (Z) {
        if (Z.code === "EACCES" || B && B.ignoreErrors) {
          Z = null;
          G = false;
        }
      }
      Q(Z, G);
    });
  }
  function JvQ(A, B) {
    try {
      return FK1.sync(A, B || {});
    } catch (Q) {
      if (B && B.ignoreErrors || Q.code === "EACCES") {
        return false;
      } else {
        throw Q;
      }
    }
  }
}