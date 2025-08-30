function () {
  function A() {}
  return function (B) {
    if (!t3(B)) {
      return {};
    }
    if (YS0) {
      return YS0(B);
    }
    A.prototype = B;
    var Q = new A();
    A.prototype = undefined;
    return Q;
  };
}