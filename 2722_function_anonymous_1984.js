($V7, QqB) => {
  QqB.exports = aP;
  var Nw0 = Zv();
  ((aP.prototype = Object.create(Nw0.prototype)).constructor = aP).className = "MapField";
  var M85 = lm();
  var AY1 = nW();
  function aP(A, B, Q, Z, G, Y) {
    Nw0.call(this, A, B, Z, undefined, undefined, G, Y);
    if (!AY1.isString(Q)) {
      throw TypeError("keyType must be a string");
    }
    this.keyType = Q;
    this.resolvedKeyType = null;
    this.map = true;
  }
  aP.fromJSON = function A(B, Q) {
    return new aP(B, Q.id, Q.keyType, Q.type, Q.options, Q.comment);
  };
  aP.prototype.toJSON = function A(B) {
    var Q = B ? Boolean(B.keepComments) : false;
    return AY1.toObject(["keyType", this.keyType, "type", this.type, "id", this.id, "extend", this.extend, "options", this.options, "comment", Q ? this.comment : undefined]);
  };
  aP.prototype.resolve = function A() {
    if (this.resolved) {
      return this;
    }
    if (M85.mapKey[this.keyType] === undefined) {
      throw Error("invalid key type: " + this.keyType);
    }
    return Nw0.prototype.resolve.call(this);
  };
  aP.d = function A(B, Q, Z) {
    if (typeof Z === "function") {
      Z = AY1.decorateType(Z).name;
    } else if (Z && typeof Z === "object") {
      Z = AY1.decorateEnum(Z).name;
    }
    return function G(Y, I) {
      AY1.decorateType(Y.constructor).add(new aP(I, B, Q, Z));
    };
  };
}