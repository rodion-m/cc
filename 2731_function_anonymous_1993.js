(PV7, $qB) => {
  $qB.exports = BD;
  var Vv1 = $11();
  ((BD.prototype = Object.create(Vv1.prototype)).constructor = BD).className = "Root";
  var hw0 = Zv();
  var CqB = mw();
  var c85 = C11();
  var Yv = nW();
  var UqB;
  var fw0;
  var ZY1;
  function BD(A) {
    Vv1.call(this, "", A);
    this.deferred = [];
    this.files = [];
  }
  BD.fromJSON = function A(B, Q) {
    if (!Q) {
      Q = new BD();
    }
    if (B.options) {
      Q.setOptions(B.options);
    }
    return Q.addJSON(B.nested);
  };
  BD.prototype.resolvePath = Yv.path.resolve;
  BD.prototype.fetch = Yv.fetch;
  function EqB() {}
  BD.prototype.load = function A(B, Q, Z) {
    if (typeof Q === "function") {
      Z = Q;
      Q = undefined;
    }
    var G = this;
    if (!Z) {
      return Yv.asPromise(A, G, B, Q);
    }
    var Y = Z === EqB;
    function I(H, z) {
      if (!Z) {
        return;
      }
      if (Y) {
        throw H;
      }
      var D = Z;
      Z = null;
      D(H, z);
    }
    function W(H) {
      var z = H.lastIndexOf("google/protobuf/");
      if (z > -1) {
        var D = H.substring(z);
        if (D in ZY1) {
          return D;
        }
      }
      return null;
    }
    function J(H, z) {
      try {
        if (Yv.isString(z) && z.charAt(0) === "{") {
          z = JSON.parse(z);
        }
        if (!Yv.isString(z)) {
          G.setOptions(z.options).addJSON(z.nested);
        } else {
          fw0.filename = H;
          var D = fw0(z, G, Q);
          var C;
          var w = 0;
          if (D.imports) {
            for (; w < D.imports.length; ++w) {
              if (C = W(D.imports[w]) || G.resolvePath(H, D.imports[w])) {
                X(C);
              }
            }
          }
          if (D.weakImports) {
            for (w = 0; w < D.weakImports.length; ++w) {
              if (C = W(D.weakImports[w]) || G.resolvePath(H, D.weakImports[w])) {
                X(C, true);
              }
            }
          }
        }
      } catch (L) {
        I(L);
      }
      if (!Y && !F) {
        I(null, G);
      }
    }
    function X(H, z) {
      H = W(H) || H;
      if (G.files.indexOf(H) > -1) {
        return;
      }
      G.files.push(H);
      if (H in ZY1) {
        if (Y) {
          J(H, ZY1[H]);
        } else {
          ++F;
          setTimeout(function () {
            --F;
            J(H, ZY1[H]);
          });
        }
        return;
      }
      if (Y) {
        var D;
        try {
          D = Yv.fs.readFileSync(H).toString("utf8");
        } catch (C) {
          if (!z) {
            I(C);
          }
          return;
        }
        J(H, D);
      } else {
        ++F;
        G.fetch(H, function (C, w) {
          --F;
          if (!Z) {
            return;
          }
          if (C) {
            if (!z) {
              I(C);
            } else if (!F) {
              I(null, G);
            }
            return;
          }
          J(H, w);
        });
      }
    }
    var F = 0;
    if (Yv.isString(B)) {
      B = [B];
    }
    for (var V = 0, K; V < B.length; ++V) {
      if (K = G.resolvePath("", B[V])) {
        X(K);
      }
    }
    if (Y) {
      return G;
    }
    if (!F) {
      I(null, G);
    }
    return;
  };
  BD.prototype.loadSync = function A(B, Q) {
    if (!Yv.isNode) {
      throw Error("not supported");
    }
    return this.load(B, Q, EqB);
  };
  BD.prototype.resolveAll = function A() {
    if (this.deferred.length) {
      throw Error("unresolvable extensions: " + this.deferred.map(function (B) {
        return "'extend " + B.extend + "' in " + B.parent.fullName;
      }).join(", "));
    }
    return Vv1.prototype.resolveAll.call(this);
  };
  var Fv1 = /^[A-Z]/;
  function DqB(A, B) {
    var Q = B.parent.lookup(B.extend);
    if (Q) {
      var Z = new hw0(B.fullName, B.id, B.type, B.rule, undefined, B.options);
      if (Q.get(Z.name)) {
        return true;
      }
      Z.declaringField = B;
      B.extensionField = Z;
      Q.add(Z);
      return true;
    }
    return false;
  }
  BD.prototype._handleAdd = function A(B) {
    if (B instanceof hw0) {
      if (B.extend !== undefined && !B.extensionField) {
        if (!DqB(this, B)) {
          this.deferred.push(B);
        }
      }
    } else if (B instanceof CqB) {
      if (Fv1.test(B.name)) {
        B.parent[B.name] = B.values;
      }
    } else if (!(B instanceof c85)) {
      if (B instanceof UqB) {
        for (var Q = 0; Q < this.deferred.length;) {
          if (DqB(this, this.deferred[Q])) {
            this.deferred.splice(Q, 1);
          } else {
            ++Q;
          }
        }
      }
      for (var Z = 0; Z < B.nestedArray.length; ++Z) {
        this._handleAdd(B._nestedArray[Z]);
      }
      if (Fv1.test(B.name)) {
        B.parent[B.name] = B;
      }
    }
  };
  BD.prototype._handleRemove = function A(B) {
    if (B instanceof hw0) {
      if (B.extend !== undefined) {
        if (B.extensionField) {
          B.extensionField.parent.remove(B.extensionField);
          B.extensionField = null;
        } else {
          var Q = this.deferred.indexOf(B);
          if (Q > -1) {
            this.deferred.splice(Q, 1);
          }
        }
      }
    } else if (B instanceof CqB) {
      if (Fv1.test(B.name)) {
        delete B.parent[B.name];
      }
    } else if (B instanceof Vv1) {
      for (var Z = 0; Z < B.nestedArray.length; ++Z) {
        this._handleRemove(B._nestedArray[Z]);
      }
      if (Fv1.test(B.name)) {
        delete B.parent[B.name];
      }
    }
  };
  BD._configure = function (A, B, Q) {
    UqB = A;
    fw0 = B;
    ZY1 = Q;
  };
}