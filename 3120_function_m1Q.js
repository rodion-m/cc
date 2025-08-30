function m1Q(A) {
  var B = iD(A);
  var Q = B.length;
  while (Q--) {
    var Z = B[Q];
    var G = A[Z];
    B[Q] = [Z, G, nJ1(G)];
  }
  return B;
}