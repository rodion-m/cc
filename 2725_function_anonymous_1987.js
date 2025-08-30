(NV7, IqB) => {
  IqB.exports = _M;
  var R85 = SM();
  function _M(A) {
    if (A) {
      for (var B = Object.keys(A), Q = 0; Q < B.length; ++Q) {
        this[B[Q]] = A[B[Q]];
      }
    }
  }
  _M.create = function A(B) {
    return this.$type.create(B);
  };
  _M.encode = function A(B, Q) {
    return this.$type.encode(B, Q);
  };
  _M.encodeDelimited = function A(B, Q) {
    return this.$type.encodeDelimited(B, Q);
  };
  _M.decode = function A(B) {
    return this.$type.decode(B);
  };
  _M.decodeDelimited = function A(B) {
    return this.$type.decodeDelimited(B);
  };
  _M.verify = function A(B) {
    return this.$type.verify(B);
  };
  _M.fromObject = function A(B) {
    return this.$type.fromObject(B);
  };
  _M.toObject = function A(B, Q) {
    return this.$type.toObject(B, Q);
  };
  _M.prototype.toJSON = function A() {
    return this.$type.toObject(this, R85.toJSONOptions);
  };
}