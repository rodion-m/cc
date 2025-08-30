function (A, B) {
  var Q;
  if (z6(this, WH) === this.CLOSED) {
    return;
  }
  LZ(this, WH, this.CONNECTING);
  let Z = new zD0("error", {
    code: B,
    message: A
  });
  if ((Q = z6(this, we)) != null) {
    Q.call(this, Z);
  }
  this.dispatchEvent(Z);
  LZ(this, $e, setTimeout(z6(this, ND0), z6(this, xZ1)));
}