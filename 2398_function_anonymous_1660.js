(QB7, i0B) => {
  var jZ1 = _0B();
  var c0B = cy1();
  var ay1 = Qm();
  var py1 = nz0();
  var ty6 = d0B();
  i0B.exports = xx;
  xx.normalizeId = _x;
  xx.fullPath = iy1;
  xx.url = ny1;
  xx.ids = Zk6;
  xx.inlineRef = az0;
  xx.schema = sy1;
  function xx(A, B, Q) {
    var Z = this._refs[Q];
    if (typeof Z == "string") {
      if (this._refs[Z]) {
        Z = this._refs[Z];
      } else {
        return xx.call(this, A, B, Z);
      }
    }
    Z = Z || this._schemas[Q];
    if (Z instanceof py1) {
      if (az0(Z.schema, this._opts.inlineRefs)) {
        return Z.schema;
      } else {
        return Z.validate || this._compile(Z);
      }
    }
    var G = sy1.call(this, B, Q);
    var Y;
    var I;
    var W;
    if (G) {
      Y = G.schema;
      B = G.root;
      W = G.baseId;
    }
    if (Y instanceof py1) {
      I = Y.validate || A.call(this, Y.schema, B, undefined, W);
    } else if (Y !== undefined) {
      I = az0(Y, this._opts.inlineRefs) ? Y : A.call(this, Y, B, undefined, W);
    }
    return I;
  }
  function sy1(A, B) {
    var Q = jZ1.parse(B);
    var Z = p0B(Q);
    var G = iy1(this._getId(A.schema));
    if (Object.keys(A.schema).length === 0 || Z !== G) {
      var Y = _x(Z);
      var I = this._refs[Y];
      if (typeof I == "string") {
        return ey6.call(this, A, I, Q);
      } else if (I instanceof py1) {
        if (!I.validate) {
          this._compile(I);
        }
        A = I;
      } else {
        I = this._schemas[Y];
        if (I instanceof py1) {
          if (!I.validate) {
            this._compile(I);
          }
          if (Y == _x(B)) {
            return {
              schema: I,
              root: A,
              baseId: G
            };
          }
          A = I;
        } else {
          return;
        }
      }
      if (!A.schema) {
        return;
      }
      G = iy1(this._getId(A.schema));
    }
    return l0B.call(this, Q, G, A.schema, A);
  }
  function ey6(A, B, Q) {
    var Z = sy1.call(this, A, B);
    if (Z) {
      var {
        schema: G,
        baseId: Y
      } = Z;
      A = Z.root;
      var I = this._getId(G);
      if (I) {
        Y = ny1(Y, I);
      }
      return l0B.call(this, Q, Y, G, A);
    }
  }
  var Ak6 = ay1.toHash(["properties", "patternProperties", "enum", "dependencies", "definitions"]);
  function l0B(A, B, Q, Z) {
    A.fragment = A.fragment || "";
    if (A.fragment.slice(0, 1) != "/") {
      return;
    }
    var G = A.fragment.split("/");
    for (var Y = 1; Y < G.length; Y++) {
      var I = G[Y];
      if (I) {
        I = ay1.unescapeFragment(I);
        Q = Q[I];
        if (Q === undefined) {
          break;
        }
        var W;
        if (!Ak6[I]) {
          W = this._getId(Q);
          if (W) {
            B = ny1(B, W);
          }
          if (Q.$ref) {
            var J = ny1(B, Q.$ref);
            var X = sy1.call(this, Z, J);
            if (X) {
              Q = X.schema;
              Z = X.root;
              B = X.baseId;
            }
          }
        }
      }
    }
    if (Q !== undefined && Q !== Z.schema) {
      return {
        schema: Q,
        root: Z,
        baseId: B
      };
    }
  }
  var Bk6 = ay1.toHash(["type", "format", "pattern", "maxLength", "minLength", "maxProperties", "minProperties", "maxItems", "minItems", "maximum", "minimum", "uniqueItems", "multipleOf", "required", "enum"]);
  function az0(A, B) {
    if (B === false) {
      return false;
    }
    if (B === undefined || B === true) {
      return sz0(A);
    } else if (B) {
      return rz0(A) <= B;
    }
  }
  function sz0(A) {
    var B;
    if (Array.isArray(A)) {
      for (var Q = 0; Q < A.length; Q++) {
        B = A[Q];
        if (typeof B == "object" && !sz0(B)) {
          return false;
        }
      }
    } else {
      for (var Z in A) {
        if (Z == "$ref") {
          return false;
        }
        B = A[Z];
        if (typeof B == "object" && !sz0(B)) {
          return false;
        }
      }
    }
    return true;
  }
  function rz0(A) {
    var B = 0;
    var Q;
    if (Array.isArray(A)) {
      for (var Z = 0; Z < A.length; Z++) {
        Q = A[Z];
        if (typeof Q == "object") {
          B += rz0(Q);
        }
        if (B == Infinity) {
          return Infinity;
        }
      }
    } else {
      for (var G in A) {
        if (G == "$ref") {
          return Infinity;
        }
        if (Bk6[G]) {
          B++;
        } else {
          Q = A[G];
          if (typeof Q == "object") {
            B += rz0(Q) + 1;
          }
          if (B == Infinity) {
            return Infinity;
          }
        }
      }
    }
    return B;
  }
  function iy1(A, B) {
    if (B !== false) {
      A = _x(A);
    }
    var Q = jZ1.parse(A);
    return p0B(Q);
  }
  function p0B(A) {
    return jZ1.serialize(A).split("#")[0] + "#";
  }
  var Qk6 = /#\/?$/;
  function _x(A) {
    if (A) {
      return A.replace(Qk6, "");
    } else {
      return "";
    }
  }
  function ny1(A, B) {
    B = _x(B);
    return jZ1.resolve(A, B);
  }
  function Zk6(A) {
    var B = _x(this._getId(A));
    var Q = {
      "": B
    };
    var Z = {
      "": iy1(B, false)
    };
    var G = {};
    var Y = this;
    ty6(A, {
      allKeys: true
    }, function (I, W, J, X, F, V, K) {
      if (W === "") {
        return;
      }
      var H = Y._getId(I);
      var z = Q[X];
      var D = Z[X] + "/" + F;
      if (K !== undefined) {
        D += "/" + (typeof K == "number" ? K : ay1.escapeFragment(K));
      }
      if (typeof H == "string") {
        H = z = _x(z ? jZ1.resolve(z, H) : H);
        var C = Y._refs[H];
        if (typeof C == "string") {
          C = Y._refs[C];
        }
        if (C && C.schema) {
          if (!c0B(I, C.schema)) {
            throw new Error("id \"" + H + "\" resolves to more than one schema");
          }
        } else if (H != _x(D)) {
          if (H[0] == "#") {
            if (G[H] && !c0B(I, G[H])) {
              throw new Error("id \"" + H + "\" resolves to more than one schema");
            }
            G[H] = I;
          } else {
            Y._refs[H] = D;
          }
        }
      }
      Q[W] = z;
      Z[W] = D;
    });
    return G;
  }
}