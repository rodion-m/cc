(mB7, y2B) => {
  var M2B = BAB();
  var Zm = ry1();
  var bk6 = ZAB();
  var O2B = nz0();
  var fk6 = ez0();
  var hk6 = DAB();
  var gk6 = J2B();
  var R2B = V2B();
  var T2B = Qm();
  y2B.exports = kG;
  kG.prototype.validate = mk6;
  kG.prototype.compile = dk6;
  kG.prototype.addSchema = ck6;
  kG.prototype.addMetaSchema = lk6;
  kG.prototype.validateSchema = pk6;
  kG.prototype.getSchema = nk6;
  kG.prototype.removeSchema = sk6;
  kG.prototype.addFormat = Z_6;
  kG.prototype.errorsText = Q_6;
  kG.prototype._addSchema = rk6;
  kG.prototype._compile = ok6;
  kG.prototype.compileAsync = z2B();
  var Yk1 = q2B();
  kG.prototype.addKeyword = Yk1.add;
  kG.prototype.getKeyword = Yk1.get;
  kG.prototype.removeKeyword = Yk1.remove;
  kG.prototype.validateKeyword = Yk1.validate;
  var P2B = oy1();
  kG.ValidationError = P2B.Validation;
  kG.MissingRefError = P2B.MissingRef;
  kG.$dataMetaSchema = R2B;
  var Gk1 = "http://json-schema.org/draft-07/schema";
  var L2B = ["removeAdditional", "useDefaults", "coerceTypes", "strictDefaults"];
  var uk6 = ["/properties"];
  function kG(A) {
    if (!(this instanceof kG)) {
      return new kG(A);
    }
    A = this._opts = T2B.copy(A) || {};
    X_6(this);
    this._schemas = {};
    this._refs = {};
    this._fragments = {};
    this._formats = hk6(A.format);
    this._cache = A.cache || new bk6();
    this._loadingSchemas = {};
    this._compilations = [];
    this.RULES = gk6();
    this._getId = tk6(A);
    A.loopRequired = A.loopRequired || Infinity;
    if (A.errorDataPath == "property") {
      A._errorDataPathProperty = true;
    }
    if (A.serialize === undefined) {
      A.serialize = fk6;
    }
    this._metaOpts = J_6(this);
    if (A.formats) {
      I_6(this);
    }
    if (A.keywords) {
      W_6(this);
    }
    G_6(this);
    if (typeof A.meta == "object") {
      this.addMetaSchema(A.meta);
    }
    if (A.nullable) {
      this.addKeyword("nullable", {
        metaSchema: {
          type: "boolean"
        }
      });
    }
    Y_6(this);
  }
  function mk6(A, B) {
    var Q;
    if (typeof A == "string") {
      Q = this.getSchema(A);
      if (!Q) {
        throw new Error("no schema with key or ref \"" + A + "\"");
      }
    } else {
      var Z = this._addSchema(A);
      Q = Z.validate || this._compile(Z);
    }
    var G = Q(B);
    if (Q.$async !== true) {
      this.errors = Q.errors;
    }
    return G;
  }
  function dk6(A, B) {
    var Q = this._addSchema(A, undefined, B);
    return Q.validate || this._compile(Q);
  }
  function ck6(A, B, Q, Z) {
    if (Array.isArray(A)) {
      for (var G = 0; G < A.length; G++) {
        this.addSchema(A[G], undefined, Q, Z);
      }
      return this;
    }
    var Y = this._getId(A);
    if (Y !== undefined && typeof Y != "string") {
      throw new Error("schema id must be string");
    }
    B = Zm.normalizeId(B || Y);
    j2B(this, B);
    this._schemas[B] = this._addSchema(A, Q, Z, true);
    return this;
  }
  function lk6(A, B, Q) {
    this.addSchema(A, B, Q, true);
    return this;
  }
  function pk6(A, B) {
    var Q = A.$schema;
    if (Q !== undefined && typeof Q != "string") {
      throw new Error("$schema must be a string");
    }
    Q = Q || this._opts.defaultMeta || ik6(this);
    if (!Q) {
      this.logger.warn("meta-schema not available");
      this.errors = null;
      return true;
    }
    var Z = this.validate(Q, A);
    if (!Z && B) {
      var G = "schema is invalid: " + this.errorsText();
      if (this._opts.validateSchema == "log") {
        this.logger.error(G);
      } else {
        throw new Error(G);
      }
    }
    return Z;
  }
  function ik6(A) {
    var B = A._opts.meta;
    A._opts.defaultMeta = typeof B == "object" ? A._getId(B) || B : A.getSchema(Gk1) ? Gk1 : undefined;
    return A._opts.defaultMeta;
  }
  function nk6(A) {
    var B = S2B(this, A);
    switch (typeof B) {
      case "object":
        return B.validate || this._compile(B);
      case "string":
        return this.getSchema(B);
      case "undefined":
        return ak6(this, A);
    }
  }
  function ak6(A, B) {
    var Q = Zm.schema.call(A, {
      schema: {}
    }, B);
    if (Q) {
      var {
        schema: Z,
        root: G,
        baseId: Y
      } = Q;
      var I = M2B.call(A, Z, G, undefined, Y);
      A._fragments[B] = new O2B({
        ref: B,
        fragment: true,
        schema: Z,
        root: G,
        baseId: Y,
        validate: I
      });
      return I;
    }
  }
  function S2B(A, B) {
    B = Zm.normalizeId(B);
    return A._schemas[B] || A._refs[B] || A._fragments[B];
  }
  function sk6(A) {
    if (A instanceof RegExp) {
      Zk1(this, this._schemas, A);
      Zk1(this, this._refs, A);
      return this;
    }
    switch (typeof A) {
      case "undefined":
        Zk1(this, this._schemas);
        Zk1(this, this._refs);
        this._cache.clear();
        return this;
      case "string":
        var B = S2B(this, A);
        if (B) {
          this._cache.del(B.cacheKey);
        }
        delete this._schemas[A];
        delete this._refs[A];
        return this;
      case "object":
        var Q = this._opts.serialize;
        var Z = Q ? Q(A) : A;
        this._cache.del(Z);
        var G = this._getId(A);
        if (G) {
          G = Zm.normalizeId(G);
          delete this._schemas[G];
          delete this._refs[G];
        }
    }
    return this;
  }
  function Zk1(A, B, Q) {
    for (var Z in B) {
      var G = B[Z];
      if (!G.meta && (!Q || Q.test(Z))) {
        A._cache.del(G.cacheKey);
        delete B[Z];
      }
    }
  }
  function rk6(A, B, Q, Z) {
    if (typeof A != "object" && typeof A != "boolean") {
      throw new Error("schema should be object or boolean");
    }
    var G = this._opts.serialize;
    var Y = G ? G(A) : A;
    var I = this._cache.get(Y);
    if (I) {
      return I;
    }
    Z = Z || this._opts.addUsedSchema !== false;
    var W = Zm.normalizeId(this._getId(A));
    if (W && Z) {
      j2B(this, W);
    }
    var J = this._opts.validateSchema !== false && !B;
    var X;
    if (J && !(X = W && W == Zm.normalizeId(A.$schema))) {
      this.validateSchema(A, true);
    }
    var F = Zm.ids.call(this, A);
    var V = new O2B({
      id: W,
      schema: A,
      localRefs: F,
      cacheKey: Y,
      meta: Q
    });
    if (W[0] != "#" && Z) {
      this._refs[W] = V;
    }
    this._cache.put(Y, V);
    if (J && X) {
      this.validateSchema(A, true);
    }
    return V;
  }
  function ok6(A, B) {
    if (A.compiling) {
      A.validate = G;
      G.schema = A.schema;
      G.errors = null;
      G.root = B ? B : G;
      if (A.schema.$async === true) {
        G.$async = true;
      }
      return G;
    }
    A.compiling = true;
    var Q;
    if (A.meta) {
      Q = this._opts;
      this._opts = this._metaOpts;
    }
    var Z;
    try {
      Z = M2B.call(this, A.schema, B, A.localRefs);
    } catch (Y) {
      delete A.validate;
      throw Y;
    } finally {
      A.compiling = false;
      if (A.meta) {
        this._opts = Q;
      }
    }
    A.validate = Z;
    A.refs = Z.refs;
    A.refVal = Z.refVal;
    A.root = Z.root;
    return Z;
    function G() {
      var Y = A.validate;
      var I = Y.apply(this, arguments);
      G.errors = Y.errors;
      return I;
    }
  }
  function tk6(A) {
    switch (A.schemaId) {
      case "auto":
        return B_6;
      case "id":
        return ek6;
      default:
        return A_6;
    }
  }
  function ek6(A) {
    if (A.$id) {
      this.logger.warn("schema $id ignored", A.$id);
    }
    return A.id;
  }
  function A_6(A) {
    if (A.id) {
      this.logger.warn("schema id ignored", A.id);
    }
    return A.$id;
  }
  function B_6(A) {
    if (A.$id && A.id && A.$id != A.id) {
      throw new Error("schema $id is different from id");
    }
    return A.$id || A.id;
  }
  function Q_6(A, B) {
    A = A || this.errors;
    if (!A) {
      return "No errors";
    }
    B = B || {};
    var Q = B.separator === undefined ? ", " : B.separator;
    var Z = B.dataVar === undefined ? "data" : B.dataVar;
    var G = "";
    for (var Y = 0; Y < A.length; Y++) {
      var I = A[Y];
      if (I) {
        G += Z + I.dataPath + " " + I.message + Q;
      }
    }
    return G.slice(0, -Q.length);
  }
  function Z_6(A, B) {
    if (typeof B == "string") {
      B = new RegExp(B);
    }
    this._formats[A] = B;
    return this;
  }
  function G_6(A) {
    var B;
    if (A._opts.$data) {
      B = N2B();
      A.addMetaSchema(B, B.$id, true);
    }
    if (A._opts.meta === false) {
      return;
    }
    var Q = WD0();
    if (A._opts.$data) {
      Q = R2B(Q, uk6);
    }
    A.addMetaSchema(Q, Gk1, true);
    A._refs["http://json-schema.org/schema"] = Gk1;
  }
  function Y_6(A) {
    var B = A._opts.schemas;
    if (!B) {
      return;
    }
    if (Array.isArray(B)) {
      A.addSchema(B);
    } else {
      for (var Q in B) {
        A.addSchema(B[Q], Q);
      }
    }
  }
  function I_6(A) {
    for (var B in A._opts.formats) {
      var Q = A._opts.formats[B];
      A.addFormat(B, Q);
    }
  }
  function W_6(A) {
    for (var B in A._opts.keywords) {
      var Q = A._opts.keywords[B];
      A.addKeyword(B, Q);
    }
  }
  function j2B(A, B) {
    if (A._schemas[B] || A._refs[B]) {
      throw new Error("schema with key or id \"" + B + "\" already exists");
    }
  }
  function J_6(A) {
    var B = T2B.copy(A._opts);
    for (var Q = 0; Q < L2B.length; Q++) {
      delete B[L2B[Q]];
    }
    return B;
  }
  function X_6(A) {
    var B = A._opts.logger;
    if (B === false) {
      A.logger = {
        log: XD0,
        warn: XD0,
        error: XD0
      };
    } else {
      if (B === undefined) {
        B = console;
      }
      if (typeof B != "object" || !B.log || !B.warn || !B.error) {
        throw new Error("logger must implement log, warn and error methods");
      }
      A.logger = B;
    }
  }
  function XD0() {}
}