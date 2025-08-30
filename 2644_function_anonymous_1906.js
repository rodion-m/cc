(bX7, FCB) => {
  FCB.exports = gm;
  var XCB = Ox1();
  (gm.prototype = Object.create(XCB.prototype)).constructor = gm;
  var JCB = SM();
  function gm(A) {
    XCB.call(this, A);
  }
  gm._configure = function () {
    if (JCB.Buffer) {
      gm.prototype._slice = JCB.Buffer.prototype.slice;
    }
  };
  gm.prototype.string = function A() {
    var B = this.uint32();
    if (this.buf.utf8Slice) {
      return this.buf.utf8Slice(this.pos, this.pos = Math.min(this.pos + B, this.len));
    } else {
      return this.buf.toString("utf-8", this.pos, this.pos = Math.min(this.pos + B, this.len));
    }
  };
  gm._configure();
}