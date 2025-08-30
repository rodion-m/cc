(bn8, _n2) => {
  var Hj1 = ft().Buffer;
  var kE6 = X1("stream");
  var _E6 = X1("util");
  function zj1(A) {
    this.buffer = null;
    this.writable = true;
    this.readable = true;
    if (!A) {
      this.buffer = Hj1.alloc(0);
      return this;
    }
    if (typeof A.pipe === "function") {
      this.buffer = Hj1.alloc(0);
      A.pipe(this);
      return this;
    }
    if (A.length || typeof A === "object") {
      this.buffer = A;
      this.writable = false;
      process.nextTick(function () {
        this.emit("end", A);
        this.readable = false;
        this.emit("close");
      }.bind(this));
      return this;
    }
    throw new TypeError("Unexpected data type (" + typeof A + ")");
  }
  _E6.inherits(zj1, kE6);
  zj1.prototype.write = function A(B) {
    this.buffer = Hj1.concat([this.buffer, Hj1.from(B)]);
    this.emit("data", B);
  };
  zj1.prototype.end = function A(B) {
    if (B) {
      this.write(B);
    }
    this.emit("end", B);
    this.emit("close");
    this.writable = false;
    this.readable = false;
  };
  _n2.exports = zj1;
}