(EV7, BqB) => {
  BqB.exports = W8;
  var qw0 = pm();
  ((W8.prototype = Object.create(qw0.prototype)).constructor = W8).className = "Namespace";
  var twB = Zv();
  var Qv1 = nW();
  var L85 = C11();
  var U11;
  var eG1;
  var E11;
  W8.fromJSON = function A(B, Q) {
    return new W8(B, Q.options).addJSON(Q.nested);
  };
  function ewB(A, B) {
    if (!A || !A.length) {
      return;
    }
    var Q = {};
    for (var Z = 0; Z < A.length; ++Z) {
      Q[A[Z].name] = A[Z].toJSON(B);
    }
    return Q;
  }
  W8.arrayToJSON = ewB;
  W8.isReservedId = function A(B, Q) {
    if (B) {
      for (var Z = 0; Z < B.length; ++Z) {
        if (typeof B[Z] !== "string" && B[Z][0] <= Q && B[Z][1] > Q) {
          return true;
        }
      }
    }
    return false;
  };
  W8.isReservedName = function A(B, Q) {
    if (B) {
      for (var Z = 0; Z < B.length; ++Z) {
        if (B[Z] === Q) {
          return true;
        }
      }
    }
    return false;
  };
  function W8(A, B) {
    qw0.call(this, A, B);
    this.nested = undefined;
    this._nestedArray = null;
  }
  function AqB(A) {
    A._nestedArray = null;
    return A;
  }
  Object.defineProperty(W8.prototype, "nestedArray", {
    get: function () {
      return this._nestedArray ||= Qv1.toArray(this.nested);
    }
  });
  W8.prototype.toJSON = function A(B) {
    return Qv1.toObject(["options", this.options, "nested", ewB(this.nestedArray, B)]);
  };
  W8.prototype.addJSON = function A(B) {
    var Q = this;
    if (B) {
      for (var Z = Object.keys(B), G = 0, Y; G < Z.length; ++G) {
        Y = B[Z[G]];
        Q.add((Y.fields !== undefined ? U11.fromJSON : Y.values !== undefined ? E11.fromJSON : Y.methods !== undefined ? eG1.fromJSON : Y.id !== undefined ? twB.fromJSON : W8.fromJSON)(Z[G], Y));
      }
    }
    return this;
  };
  W8.prototype.get = function A(B) {
    return this.nested && this.nested[B] || null;
  };
  W8.prototype.getEnum = function A(B) {
    if (this.nested && this.nested[B] instanceof E11) {
      return this.nested[B].values;
    }
    throw Error("no such enum: " + B);
  };
  W8.prototype.add = function A(B) {
    if ((!(B instanceof twB) || B.extend === undefined) && !(B instanceof U11) && !(B instanceof L85) && !(B instanceof E11) && !(B instanceof eG1) && !(B instanceof W8)) {
      throw TypeError("object must be a valid nested object");
    }
    if (!this.nested) {
      this.nested = {};
    } else {
      var Q = this.get(B.name);
      if (Q) {
        if (Q instanceof W8 && B instanceof W8 && !(Q instanceof U11) && !(Q instanceof eG1)) {
          var Z = Q.nestedArray;
          for (var G = 0; G < Z.length; ++G) {
            B.add(Z[G]);
          }
          this.remove(Q);
          if (!this.nested) {
            this.nested = {};
          }
          B.setOptions(Q.options, true);
        } else {
          throw Error("duplicate name '" + B.name + "' in " + this);
        }
      }
    }
    this.nested[B.name] = B;
    B.onAdd(this);
    return AqB(this);
  };
  W8.prototype.remove = function A(B) {
    if (!(B instanceof qw0)) {
      throw TypeError("object must be a ReflectionObject");
    }
    if (B.parent !== this) {
      throw Error(B + " is not a member of " + this);
    }
    delete this.nested[B.name];
    if (!Object.keys(this.nested).length) {
      this.nested = undefined;
    }
    B.onRemove(this);
    return AqB(this);
  };
  W8.prototype.define = function A(B, Q) {
    if (Qv1.isString(B)) {
      B = B.split(".");
    } else if (!Array.isArray(B)) {
      throw TypeError("illegal path");
    }
    if (B && B.length && B[0] === "") {
      throw Error("path must be relative");
    }
    var Z = this;
    while (B.length > 0) {
      var G = B.shift();
      if (Z.nested && Z.nested[G]) {
        Z = Z.nested[G];
        if (!(Z instanceof W8)) {
          throw Error("path conflicts with non-namespace objects");
        }
      } else {
        Z.add(Z = new W8(G));
      }
    }
    if (Q) {
      Z.addJSON(Q);
    }
    return Z;
  };
  W8.prototype.resolveAll = function A() {
    var B = this.nestedArray;
    var Q = 0;
    while (Q < B.length) {
      if (B[Q] instanceof W8) {
        B[Q++].resolveAll();
      } else {
        B[Q++].resolve();
      }
    }
    return this.resolve();
  };
  W8.prototype.lookup = function A(B, Q, Z) {
    if (typeof Q === "boolean") {
      Z = Q;
      Q = undefined;
    } else if (Q && !Array.isArray(Q)) {
      Q = [Q];
    }
    if (Qv1.isString(B) && B.length) {
      if (B === ".") {
        return this.root;
      }
      B = B.split(".");
    } else if (!B.length) {
      return this;
    }
    if (B[0] === "") {
      return this.root.lookup(B.slice(1), Q);
    }
    var G = this.get(B[0]);
    if (G) {
      if (B.length === 1) {
        if (!Q || Q.indexOf(G.constructor) > -1) {
          return G;
        }
      } else if (G instanceof W8 && (G = G.lookup(B.slice(1), Q, true))) {
        return G;
      }
    } else {
      for (var Y = 0; Y < this.nestedArray.length; ++Y) {
        if (this._nestedArray[Y] instanceof W8 && (G = this._nestedArray[Y].lookup(B, Q, true))) {
          return G;
        }
      }
    }
    if (this.parent === null || Z) {
      return null;
    }
    return this.parent.lookup(B, Q);
  };
  W8.prototype.lookupType = function A(B) {
    var Q = this.lookup(B, [U11]);
    if (!Q) {
      throw Error("no such type: " + B);
    }
    return Q;
  };
  W8.prototype.lookupEnum = function A(B) {
    var Q = this.lookup(B, [E11]);
    if (!Q) {
      throw Error("no such Enum '" + B + "' in " + this);
    }
    return Q;
  };
  W8.prototype.lookupTypeOrEnum = function A(B) {
    var Q = this.lookup(B, [U11, E11]);
    if (!Q) {
      throw Error("no such Type or Enum '" + B + "' in " + this);
    }
    return Q;
  };
  W8.prototype.lookupService = function A(B) {
    var Q = this.lookup(B, [eG1]);
    if (!Q) {
      throw Error("no such Service '" + B + "' in " + this);
    }
    return Q;
  };
  W8._configure = function (A, B, Q) {
    U11 = A;
    eG1 = B;
    E11 = Q;
  };
}