(un8, rn2) => {
  var sE6 = ft().Buffer;
  var in2 = _V0();
  var rE6 = fV0();
  var oE6 = X1("stream");
  var nn2 = hV0();
  var gV0 = X1("util");
  function an2(A, B) {
    return sE6.from(A, B).toString("base64").replace(/=/g, "").replace(/\+/g, "-").replace(/\//g, "_");
  }
  function tE6(A, B, Q) {
    Q = Q || "utf8";
    var Z = an2(nn2(A), "binary");
    var G = an2(nn2(B), Q);
    return gV0.format("%s.%s", Z, G);
  }
  function sn2(A) {
    var {
      header: B,
      payload: Q
    } = A;
    var Z = A.secret || A.privateKey;
    var G = A.encoding;
    var Y = rE6(B.alg);
    var I = tE6(B, Q, G);
    var W = Y.sign(I, Z);
    return gV0.format("%s.%s", I, W);
  }
  function Cj1(A) {
    var B = A.secret || A.privateKey || A.key;
    var Q = new in2(B);
    this.readable = true;
    this.header = A.header;
    this.encoding = A.encoding;
    this.secret = this.privateKey = this.key = Q;
    this.payload = new in2(A.payload);
    this.secret.once("close", function () {
      if (!this.payload.writable && this.readable) {
        this.sign();
      }
    }.bind(this));
    this.payload.once("close", function () {
      if (!this.secret.writable && this.readable) {
        this.sign();
      }
    }.bind(this));
  }
  gV0.inherits(Cj1, oE6);
  Cj1.prototype.sign = function A() {
    try {
      var B = sn2({
        header: this.header,
        payload: this.payload.buffer,
        secret: this.secret.buffer,
        encoding: this.encoding
      });
      this.emit("done", B);
      this.emit("data", B);
      this.emit("end");
      this.readable = false;
      return B;
    } catch (Q) {
      this.readable = false;
      this.emit("error", Q);
      this.emit("close");
    }
  };
  Cj1.sign = sn2;
  rn2.exports = Cj1;
}