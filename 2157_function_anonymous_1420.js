(jf8, ES2) => {
  var MA6 = CS2();
  var OA6 = Array.prototype.concat;
  var RA6 = Array.prototype.slice;
  var US2 = ES2.exports = function A(B) {
    var Q = [];
    for (var Z = 0, G = B.length; Z < G; Z++) {
      var Y = B[Z];
      if (MA6(Y)) {
        Q = OA6.call(Q, RA6.call(Y));
      } else {
        Q.push(Y);
      }
    }
    return Q;
  };
  US2.wrap = function (A) {
    return function () {
      return A(US2(arguments));
    };
  };
}