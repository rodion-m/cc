(WB7, QAB) => {
  var Bk1 = QAB.exports = function A() {
    this._cache = {};
  };
  Bk1.prototype.put = function A(B, Q) {
    this._cache[B] = Q;
  };
  Bk1.prototype.get = function A(B) {
    return this._cache[B];
  };
  Bk1.prototype.del = function A(B) {
    delete this._cache[B];
  };
  Bk1.prototype.clear = function A() {
    this._cache = {};
  };
}