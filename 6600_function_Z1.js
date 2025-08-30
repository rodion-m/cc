function (A, B) {
  var Q;
  if (z6(this, WH) !== this.CLOSED) {
    LZ(this, WH, this.CLOSED);
  }
  let Z = new zD0("error", {
    code: B,
    message: A
  });
  if ((Q = z6(this, we)) != null) {
    Q.call(this, Z);
  }
  this.dispatchEvent(Z);
}