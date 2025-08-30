j$5 => {
  var KbB = vG();
  j$5.property = function (A) {
    if (Array.isArray(A.type)) {
      var B = Object.create(null);
      A.type.forEach(function (G) {
        B[G.value || G] = G.alias || G;
      });
      var Q = A.missing;
      if (Q === undefined) {
        Q = null;
      }
      var Z = A.invalid;
      if (Z === undefined) {
        Z = Q;
      }
      return {
        get: function () {
          var G = this._getattr(A.name);
          if (G === null) {
            return Q;
          }
          G = B[G.toLowerCase()];
          if (G !== undefined) {
            return G;
          }
          if (Z !== null) {
            return Z;
          }
          return G;
        },
        set: function (G) {
          this._setattr(A.name, G);
        }
      };
    } else if (A.type === Boolean) {
      return {
        get: function () {
          return this.hasAttribute(A.name);
        },
        set: function (G) {
          if (G) {
            this._setattr(A.name, "");
          } else {
            this.removeAttribute(A.name);
          }
        }
      };
    } else if (A.type === Number || A.type === "long" || A.type === "unsigned long" || A.type === "limited unsigned long with fallback") {
      return S$5(A);
    } else if (!A.type || A.type === String) {
      return {
        get: function () {
          return this._getattr(A.name) || "";
        },
        set: function (G) {
          if (A.treatNullAsEmptyString && G === null) {
            G = "";
          }
          this._setattr(A.name, G);
        }
      };
    } else if (typeof A.type === "function") {
      return A.type(A.name, A);
    }
    throw new Error("Invalid attribute definition");
  };
  function S$5(A) {
    var B;
    if (typeof A.default === "function") {
      B = A.default;
    } else if (typeof A.default === "number") {
      B = function () {
        return A.default;
      };
    } else {
      B = function () {
        KbB.assert(false, typeof A.default);
      };
    }
    var Q = A.type === "unsigned long";
    var Z = A.type === "long";
    var G = A.type === "limited unsigned long with fallback";
    var Y = A.min;
    var I = A.max;
    var W = A.setmin;
    if (Y === undefined) {
      if (Q) {
        Y = 0;
      }
      if (Z) {
        Y = -2147483648;
      }
      if (G) {
        Y = 1;
      }
    }
    if (I === undefined) {
      if (Q || Z || G) {
        I = 2147483647;
      }
    }
    return {
      get: function () {
        var J = this._getattr(A.name);
        var X = A.float ? parseFloat(J) : parseInt(J, 10);
        if (J === null || !isFinite(X) || Y !== undefined && X < Y || I !== undefined && X > I) {
          return B.call(this);
        }
        if (Q || Z || G) {
          if (!/^[ \t\n\f\r]*[-+]?[0-9]/.test(J)) {
            return B.call(this);
          }
          X = X | 0;
        }
        return X;
      },
      set: function (J) {
        if (!A.float) {
          J = Math.floor(J);
        }
        if (W !== undefined && J < W) {
          KbB.IndexSizeError(A.name + " set to " + J);
        }
        if (Q) {
          J = J < 0 || J > 2147483647 ? B.call(this) : J | 0;
        } else if (G) {
          J = J < 1 || J > 2147483647 ? B.call(this) : J | 0;
        } else if (Z) {
          J = J < -2147483648 || J > 2147483647 ? B.call(this) : J | 0;
        }
        this._setattr(A.name, String(J));
      }
    };
  }
  j$5.registerChangeHandler = function (A, B, Q) {
    var Z = A.prototype;
    if (!Object.prototype.hasOwnProperty.call(Z, "_attributeChangeHandlers")) {
      Z._attributeChangeHandlers = Object.create(Z._attributeChangeHandlers || null);
    }
    Z._attributeChangeHandlers[B] = Q;
  };
}