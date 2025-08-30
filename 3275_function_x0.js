function $x0(A, B, Q) {
  c2.call(this, A == null ? "canceled" : A, c2.ERR_CANCELED, B, Q);
  this.name = "CanceledError";
}