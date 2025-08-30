(CV7, awB) => {
  awB.exports = YE;
  var ex1 = pm();
  ((YE.prototype = Object.create(ex1.prototype)).constructor = YE).className = "Field";
  var iwB = mw();
  var nwB = lm();
  var DI = nW();
  var ww0;
  var N85 = /^required|optional|repeated$/;
  YE.fromJSON = function A(B, Q) {
    return new YE(B, Q.id, Q.type, Q.rule, Q.extend, Q.options, Q.comment);
  };
  function YE(A, B, Q, Z, G, Y, I) {
    if (DI.isObject(Z)) {
      I = G;
      Y = Z;
      Z = G = undefined;
    } else if (DI.isObject(G)) {
      I = Y;
      Y = G;
      G = undefined;
    }
    ex1.call(this, A, Y);
    if (!DI.isInteger(B) || B < 0) {
      throw TypeError("id must be a non-negative integer");
    }
    if (!DI.isString(Q)) {
      throw TypeError("type must be a string");
    }
    if (Z !== undefined && !N85.test(Z = Z.toString().toLowerCase())) {
      throw TypeError("rule must be a string rule");
    }
    if (G !== undefined && !DI.isString(G)) {
      throw TypeError("extend must be a string");
    }
    if (Z === "proto3_optional") {
      Z = "optional";
    }
    this.rule = Z && Z !== "optional" ? Z : undefined;
    this.type = Q;
    this.id = B;
    this.extend = G || undefined;
    this.required = Z === "required";
    this.optional = !this.required;
    this.repeated = Z === "repeated";
    this.map = false;
    this.message = null;
    this.partOf = null;
    this.typeDefault = null;
    this.defaultValue = null;
    this.long = DI.Long ? nwB.long[Q] !== undefined : false;
    this.bytes = Q === "bytes";
    this.resolvedType = null;
    this.extensionField = null;
    this.declaringField = null;
    this._packed = null;
    this.comment = I;
  }
  Object.defineProperty(YE.prototype, "packed", {
    get: function () {
      if (this._packed === null) {
        this._packed = this.getOption("packed") !== false;
      }
      return this._packed;
    }
  });
  YE.prototype.setOption = function A(B, Q, Z) {
    if (B === "packed") {
      this._packed = null;
    }
    return ex1.prototype.setOption.call(this, B, Q, Z);
  };
  YE.prototype.toJSON = function A(B) {
    var Q = B ? Boolean(B.keepComments) : false;
    return DI.toObject(["rule", this.rule !== "optional" && this.rule || undefined, "type", this.type, "id", this.id, "extend", this.extend, "options", this.options, "comment", Q ? this.comment : undefined]);
  };
  YE.prototype.resolve = function A() {
    if (this.resolved) {
      return this;
    }
    if ((this.typeDefault = nwB.defaults[this.type]) === undefined) {
      this.resolvedType = (this.declaringField ? this.declaringField.parent : this.parent).lookupTypeOrEnum(this.type);
      if (this.resolvedType instanceof ww0) {
        this.typeDefault = null;
      } else {
        this.typeDefault = this.resolvedType.values[Object.keys(this.resolvedType.values)[0]];
      }
    } else if (this.options && this.options.proto3_optional) {
      this.typeDefault = null;
    }
    if (this.options && this.options.default != null) {
      this.typeDefault = this.options.default;
      if (this.resolvedType instanceof iwB && typeof this.typeDefault === "string") {
        this.typeDefault = this.resolvedType.values[this.typeDefault];
      }
    }
    if (this.options) {
      if (this.options.packed === true || this.options.packed !== undefined && this.resolvedType && !(this.resolvedType instanceof iwB)) {
        delete this.options.packed;
      }
      if (!Object.keys(this.options).length) {
        this.options = undefined;
      }
    }
    if (this.long) {
      this.typeDefault = DI.Long.fromNumber(this.typeDefault, this.type.charAt(0) === "u");
      if (Object.freeze) {
        Object.freeze(this.typeDefault);
      }
    } else if (this.bytes && typeof this.typeDefault === "string") {
      var B;
      if (DI.base64.test(this.typeDefault)) {
        DI.base64.decode(this.typeDefault, B = DI.newBuffer(DI.base64.length(this.typeDefault)), 0);
      } else {
        DI.utf8.write(this.typeDefault, B = DI.newBuffer(DI.utf8.length(this.typeDefault)), 0);
      }
      this.typeDefault = B;
    }
    if (this.map) {
      this.defaultValue = DI.emptyObject;
    } else if (this.repeated) {
      this.defaultValue = DI.emptyArray;
    } else {
      this.defaultValue = this.typeDefault;
    }
    if (this.parent instanceof ww0) {
      this.parent.ctor.prototype[this.name] = this.defaultValue;
    }
    return ex1.prototype.resolve.call(this);
  };
  YE.d = function A(B, Q, Z, G) {
    if (typeof Q === "function") {
      Q = DI.decorateType(Q).name;
    } else if (Q && typeof Q === "object") {
      Q = DI.decorateEnum(Q).name;
    }
    return function Y(I, W) {
      DI.decorateType(I.constructor).add(new YE(W, B, Q, Z, {
        default: G
      }));
    };
  };
  YE._configure = function A(B) {
    ww0 = B;
  };
}