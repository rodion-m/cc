function FoB(A, B) {
  var Q = this.__data__;
  var Z = Lj(Q, A);
  if (Z < 0) {
    ++this.size;
    Q.push([A, B]);
  } else {
    Q[Z][1] = B;
  }
  return this;
}