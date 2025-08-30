(Tb7, EbB) => {
  var fO0 = vG();
  EbB.exports = UbB;
  function UbB(A, B) {
    this._getString = A;
    this._setString = B;
    this._length = 0;
    this._lastStringValue = "";
    this._update();
  }
  Object.defineProperties(UbB.prototype, {
    length: {
      get: function () {
        return this._length;
      }
    },
    item: {
      value: function (A) {
        var B = f01(this);
        if (A < 0 || A >= B.length) {
          return null;
        }
        return B[A];
      }
    },
    contains: {
      value: function (A) {
        A = String(A);
        var B = f01(this);
        return B.indexOf(A) > -1;
      }
    },
    add: {
      value: function () {
        var A = f01(this);
        for (var B = 0, Q = arguments.length; B < Q; B++) {
          var Z = MI1(arguments[B]);
          if (A.indexOf(Z) < 0) {
            A.push(Z);
          }
        }
        this._update(A);
      }
    },
    remove: {
      value: function () {
        var A = f01(this);
        for (var B = 0, Q = arguments.length; B < Q; B++) {
          var Z = MI1(arguments[B]);
          var G = A.indexOf(Z);
          if (G > -1) {
            A.splice(G, 1);
          }
        }
        this._update(A);
      }
    },
    toggle: {
      value: function A(B, Q) {
        B = MI1(B);
        if (this.contains(B)) {
          if (Q === undefined || Q === false) {
            this.remove(B);
            return false;
          }
          return true;
        } else {
          if (Q === undefined || Q === true) {
            this.add(B);
            return true;
          }
          return false;
        }
      }
    },
    replace: {
      value: function A(B, Q) {
        if (String(Q) === "") {
          fO0.SyntaxError();
        }
        B = MI1(B);
        Q = MI1(Q);
        var Z = f01(this);
        var G = Z.indexOf(B);
        if (G < 0) {
          return false;
        }
        var Y = Z.indexOf(Q);
        if (Y < 0) {
          Z[G] = Q;
        } else if (G < Y) {
          Z[G] = Q;
          Z.splice(Y, 1);
        } else {
          Z.splice(G, 1);
        }
        this._update(Z);
        return true;
      }
    },
    toString: {
      value: function () {
        return this._getString();
      }
    },
    value: {
      get: function () {
        return this._getString();
      },
      set: function (A) {
        this._setString(A);
        this._update();
      }
    },
    _update: {
      value: function (A) {
        if (A) {
          CbB(this, A);
          this._setString(A.join(" ").trim());
        } else {
          CbB(this, f01(this));
        }
        this._lastStringValue = this._getString();
      }
    }
  });
  function CbB(A, B) {
    var Q = A._length;
    var Z;
    A._length = B.length;
    for (Z = 0; Z < B.length; Z++) {
      A[Z] = B[Z];
    }
    for (; Z < Q; Z++) {
      A[Z] = undefined;
    }
  }
  function MI1(A) {
    A = String(A);
    if (A === "") {
      fO0.SyntaxError();
    }
    if (/[ \t\r\n\f]/.test(A)) {
      fO0.InvalidCharacterError();
    }
    return A;
  }
  function x$5(A) {
    var B = A._length;
    var Q = Array(B);
    for (var Z = 0; Z < B; Z++) {
      Q[Z] = A[Z];
    }
    return Q;
  }
  function f01(A) {
    var B = A._getString();
    if (B === A._lastStringValue) {
      return x$5(A);
    }
    var Q = B.replace(/(^[ \t\r\n\f]+)|([ \t\r\n\f]+$)/g, "");
    if (Q === "") {
      return [];
    } else {
      var Z = Object.create(null);
      return Q.split(/[ \t\r\n\f]+/g).filter(function (G) {
        var Y = "$" + G;
        if (Z[Y]) {
          return false;
        }
        Z[Y] = true;
        return true;
      });
    }
  }
}