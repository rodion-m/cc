function orB(A) {
  var B = this.__data__;
  if (tO) {
    var Q = B[A];
    if (Q === arB) {
      return undefined;
    } else {
      return Q;
    }
  }
  if (rrB.call(B, A)) {
    return B[A];
  } else {
    return undefined;
  }
}