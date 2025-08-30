(UV7, owB) => {
  owB.exports = IE;
  var Bv1 = pm();
  ((IE.prototype = Object.create(Bv1.prototype)).constructor = IE).className = "OneOf";
  var swB = Zv();
  var Av1 = nW();
  function IE(A, B, Q, Z) {
    if (!Array.isArray(B)) {
      Q = B;
      B = undefined;
    }
    Bv1.call(this, A, Q);
    if (B !== undefined && !Array.isArray(B)) {
      throw TypeError("fieldNames must be an Array");
    }
    this.oneof = B || [];
    this.fieldsArray = [];
    this.comment = Z;
  }
  IE.fromJSON = function A(B, Q) {
    return new IE(B, Q.oneof, Q.options, Q.comment);
  };
  IE.prototype.toJSON = function A(B) {
    var Q = B ? Boolean(B.keepComments) : false;
    return Av1.toObject(["options", this.options, "oneof", this.oneof, "comment", Q ? this.comment : undefined]);
  };
  function rwB(A) {
    if (A.parent) {
      for (var B = 0; B < A.fieldsArray.length; ++B) {
        if (!A.fieldsArray[B].parent) {
          A.parent.add(A.fieldsArray[B]);
        }
      }
    }
  }
  IE.prototype.add = function A(B) {
    if (!(B instanceof swB)) {
      throw TypeError("field must be a Field");
    }
    if (B.parent && B.parent !== this.parent) {
      B.parent.remove(B);
    }
    this.oneof.push(B.name);
    this.fieldsArray.push(B);
    B.partOf = this;
    rwB(this);
    return this;
  };
  IE.prototype.remove = function A(B) {
    if (!(B instanceof swB)) {
      throw TypeError("field must be a Field");
    }
    var Q = this.fieldsArray.indexOf(B);
    if (Q < 0) {
      throw Error(B + " is not a member of " + this);
    }
    this.fieldsArray.splice(Q, 1);
    Q = this.oneof.indexOf(B.name);
    if (Q > -1) {
      this.oneof.splice(Q, 1);
    }
    B.partOf = null;
    return this;
  };
  IE.prototype.onAdd = function A(B) {
    Bv1.prototype.onAdd.call(this, B);
    var Q = this;
    for (var Z = 0; Z < this.oneof.length; ++Z) {
      var G = B.get(this.oneof[Z]);
      if (G && !G.partOf) {
        G.partOf = Q;
        Q.fieldsArray.push(G);
      }
    }
    rwB(this);
  };
  IE.prototype.onRemove = function A(B) {
    for (var Q = 0, Z; Q < this.fieldsArray.length; ++Q) {
      if ((Z = this.fieldsArray[Q]).parent) {
        Z.parent.remove(Z);
      }
    }
    Bv1.prototype.onRemove.call(this, B);
  };
  IE.d = function A() {
    var B = new Array(arguments.length);
    var Q = 0;
    while (Q < arguments.length) {
      B[Q] = arguments[Q++];
    }
    return function Z(G, Y) {
      Av1.decorateType(G.constructor).add(new IE(Y, B));
      Object.defineProperty(G, Y, {
        get: Av1.oneOfGetter(B),
        set: Av1.oneOfSetter(B)
      });
    };
  };
}