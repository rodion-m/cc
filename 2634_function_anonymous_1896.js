(TX7, kDB) => {
  kDB.exports = qx1;
  function qx1() {
    this._listeners = {};
  }
  qx1.prototype.on = function A(B, Q, Z) {
    (this._listeners[B] ||= []).push({
      fn: Q,
      ctx: Z || this
    });
    return this;
  };
  qx1.prototype.off = function A(B, Q) {
    if (B === undefined) {
      this._listeners = {};
    } else if (Q === undefined) {
      this._listeners[B] = [];
    } else {
      var Z = this._listeners[B];
      for (var G = 0; G < Z.length;) {
        if (Z[G].fn === Q) {
          Z.splice(G, 1);
        } else {
          ++G;
        }
      }
    }
    return this;
  };
  qx1.prototype.emit = function A(B) {
    var Q = this._listeners[B];
    if (Q) {
      var Z = [];
      var G = 1;
      while (G < arguments.length) {
        Z.push(arguments[G++]);
      }
      for (G = 0; G < Q.length;) {
        Q[G].fn.apply(Q[G++].ctx, Z);
      }
    }
    return this;
  };
}