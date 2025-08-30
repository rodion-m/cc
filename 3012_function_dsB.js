function dsB(A) {
  var B = A && A.constructor;
  var Q = typeof B == "function" && B.prototype || msB;
  return A === Q;
}