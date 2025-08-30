function moB(A) {
  if (!kI(A) || sH(A) != boB) {
    return false;
  }
  var B = mc(A);
  if (B === null) {
    return true;
  }
  var Q = goB.call(B, "constructor") && B.constructor;
  return typeof Q == "function" && Q instanceof Q && Yj0.call(Q) == uoB;
}