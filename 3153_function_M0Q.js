function M0Q(A) {
  if (typeof A != "function") {
    throw new TypeError(L0Q);
  }
  return function () {
    var B = arguments;
    switch (B.length) {
      case 0:
        return !A.call(this);
      case 1:
        return !A.call(this, B[0]);
      case 2:
        return !A.call(this, B[0], B[1]);
      case 3:
        return !A.call(this, B[0], B[1], B[2]);
    }
    return !A.apply(this, B);
  };
}