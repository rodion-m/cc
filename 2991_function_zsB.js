function zsB(A) {
  var B = 0;
  var Q = 0;
  return function () {
    var Z = HsB();
    var G = KsB - (Z - Q);
    Q = Z;
    if (G > 0) {
      if (++B >= VsB) {
        return arguments[0];
      }
    } else {
      B = 0;
    }
    return A.apply(undefined, arguments);
  };
}