(fn8, xn2) => {
  var y31 = X1("buffer").Buffer;
  var xV0 = X1("buffer").SlowBuffer;
  xn2.exports = Dj1;
  function Dj1(A, B) {
    if (!y31.isBuffer(A) || !y31.isBuffer(B)) {
      return false;
    }
    if (A.length !== B.length) {
      return false;
    }
    var Q = 0;
    for (var Z = 0; Z < A.length; Z++) {
      Q |= A[Z] ^ B[Z];
    }
    return Q === 0;
  }
  Dj1.install = function () {
    y31.prototype.equal = xV0.prototype.equal = function A(B) {
      return Dj1(this, B);
    };
  };
  var xE6 = y31.prototype.equal;
  var vE6 = xV0.prototype.equal;
  Dj1.restore = function () {
    y31.prototype.equal = xE6;
    xV0.prototype.equal = vE6;
  };
}