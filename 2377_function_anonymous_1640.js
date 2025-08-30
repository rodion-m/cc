LT6 => {
  var He2 = Xe2();
  var NT6 = Ke2();
  LT6.parse = function A(B, Q) {
    return new He2(Q).parse(B);
  };
  LT6.parseFragment = function A(B, Q, Z) {
    if (typeof B === "string") {
      Z = Q;
      Q = B;
      B = null;
    }
    return new He2(Z).parseFragment(Q, B);
  };
  LT6.serialize = function (A, B) {
    return new NT6(A, B).serialize();
  };
}