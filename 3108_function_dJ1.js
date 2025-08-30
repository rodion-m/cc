function dJ1(A) {
  var B = -1;
  var Q = A == null ? 0 : A.length;
  this.__data__ = new pb();
  while (++B < Q) {
    this.add(A[B]);
  }
}