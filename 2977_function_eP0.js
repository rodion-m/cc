function eP0(A) {
  if (typeof A == "string") {
    return A;
  }
  if (j8(A)) {
    return Tc(A, eP0) + "";
  }
  if (Rc(A)) {
    if (tP0) {
      return tP0.call(A);
    } else {
      return "";
    }
  }
  var B = A + "";
  if (B == "0" && 1 / A == -faB) {
    return "-0";
  } else {
    return B;
  }
}