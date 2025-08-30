function EoB(A, B) {
  var Q = Rj(this, A);
  var Z = Q.size;
  Q.set(A, B);
  this.size += Q.size == Z ? 0 : 1;
  return this;
}