function NtB(A, B) {
  var Q = this.__data__;
  if (Q instanceof Mj) {
    var Z = Q.__data__;
    if (!Oj || Z.length < qtB - 1) {
      Z.push([A, B]);
      this.size = ++Q.size;
      return this;
    }
    Q = this.__data__ = new pb(Z);
  }
  Q.set(A, B);
  this.size = Q.size;
  return this;
}