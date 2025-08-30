(yV7, OqB) => {
  OqB.exports = vM;
  var LqB = pm();
  ((vM.prototype = Object.create(LqB.prototype)).constructor = vM).className = "Enum";
  var MqB = $11();
  var Dv1 = nW();
  function vM(A, B, Q, Z, G, Y) {
    LqB.call(this, A, Q);
    if (B && typeof B !== "object") {
      throw TypeError("values must be an object");
    }
    this.valuesById = {};
    this.values = Object.create(this.valuesById);
    this.comment = Z;
    this.comments = G || {};
    this.valuesOptions = Y;
    this.reserved = undefined;
    if (B) {
      for (var I = Object.keys(B), W = 0; W < I.length; ++W) {
        if (typeof B[I[W]] === "number") {
          this.valuesById[this.values[I[W]] = B[I[W]]] = I[W];
        }
      }
    }
  }
  vM.fromJSON = function A(B, Q) {
    var Z = new vM(B, Q.values, Q.options, Q.comment, Q.comments);
    Z.reserved = Q.reserved;
    return Z;
  };
  vM.prototype.toJSON = function A(B) {
    var Q = B ? Boolean(B.keepComments) : false;
    return Dv1.toObject(["options", this.options, "valuesOptions", this.valuesOptions, "values", this.values, "reserved", this.reserved && this.reserved.length ? this.reserved : undefined, "comment", Q ? this.comment : undefined, "comments", Q ? this.comments : undefined]);
  };
  vM.prototype.add = function A(B, Q, Z, G) {
    if (!Dv1.isString(B)) {
      throw TypeError("name must be a string");
    }
    if (!Dv1.isInteger(Q)) {
      throw TypeError("id must be an integer");
    }
    if (this.values[B] !== undefined) {
      throw Error("duplicate name '" + B + "' in " + this);
    }
    if (this.isReservedId(Q)) {
      throw Error("id " + Q + " is reserved in " + this);
    }
    if (this.isReservedName(B)) {
      throw Error("name '" + B + "' is reserved in " + this);
    }
    if (this.valuesById[Q] !== undefined) {
      if (!this.options || !this.options.allow_alias) {
        throw Error("duplicate id " + Q + " in " + this);
      }
      this.values[B] = Q;
    } else {
      this.valuesById[this.values[B] = Q] = B;
    }
    if (G) {
      if (this.valuesOptions === undefined) {
        this.valuesOptions = {};
      }
      this.valuesOptions[B] = G || null;
    }
    this.comments[B] = Z || null;
    return this;
  };
  vM.prototype.remove = function A(B) {
    if (!Dv1.isString(B)) {
      throw TypeError("name must be a string");
    }
    var Q = this.values[B];
    if (Q == null) {
      throw Error("name '" + B + "' does not exist in " + this);
    }
    delete this.valuesById[Q];
    delete this.values[B];
    delete this.comments[B];
    if (this.valuesOptions) {
      delete this.valuesOptions[B];
    }
    return this;
  };
  vM.prototype.isReservedId = function A(B) {
    return MqB.isReservedId(this.reserved, B);
  };
  vM.prototype.isReservedName = function A(B) {
    return MqB.isReservedName(this.reserved, B);
  };
}