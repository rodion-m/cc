function PoB(A) {
  if (typeof A == "string" || Rc(A)) {
    return A;
  }
  var B = A + "";
  if (B == "0" && 1 / A == -ToB) {
    return "-0";
  } else {
    return B;
  }
}