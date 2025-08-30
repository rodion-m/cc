function hc(A) {
  var B = -1;
  var Q = A == null ? 0 : A.length;
  this.clear();
  while (++B < Q) {
    var Z = A[B];
    this.set(Z[0], Z[1]);
  }
}