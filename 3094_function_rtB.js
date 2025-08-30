function rtB(A) {
  var B = A.length;
  var Q = new A.constructor(B);
  if (B && typeof A[0] == "string" && stB.call(A, "index")) {
    Q.index = A.index;
    Q.input = A.input;
  }
  return Q;
}