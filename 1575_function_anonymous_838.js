(lV8, Ie1) => {
  var {
    defineProperty: RC1,
    getOwnPropertyDescriptor: kU9,
    getOwnPropertyNames: _U9
  } = Object;
  var xU9 = Object.prototype.hasOwnProperty;
  var T5 = (A, B) => RC1(A, "name", {
    value: B,
    configurable: true
  });
  var vU9 = (A, B) => {
    for (var Q in B) {
      RC1(A, Q, {
        get: B[Q],
        enumerable: true
      });
    }
  };
  var Be1 = (A, B, Q, Z) => {
    if (B && typeof B === "object" || typeof B === "function") {
      for (let G of _U9(B)) {
        if (!xU9.call(A, G) && G !== Q) {
          RC1(A, G, {
            get: () => B[G],
            enumerable: !(Z = kU9(B, G)) || Z.enumerable
          });
        }
      }
    }
    return A;
  };
  var bU9 = (A, B, Q) => {
    Be1(A, B, "default");
    return Q && Be1(Q, B, "default");
  };
  var fU9 = A => Be1(RC1({}, "__esModule", {
    value: true
  }), A);
  var Ge1 = {};
  vU9(Ge1, {
    Client: () => hU9,
    Command: () => E$A,
    NoOpLogger: () => BE9,
    SENSITIVE_STRING: () => uU9,
    ServiceException: () => dU9,
    _json: () => Ze1,
    collectBody: () => Ae1.collectBody,
    convertMap: () => QE9,
    createAggregatedClient: () => mU9,
    decorateServiceException: () => $$A,
    emitWarningIfUnsupportedVersion: () => iU9,
    extendedEncodeURIComponent: () => Ae1.extendedEncodeURIComponent,
    getArrayIfSingleItem: () => eU9,
    getDefaultClientConfiguration: () => oU9,
    getDefaultExtensionConfiguration: () => q$A,
    getValueFromTextNode: () => N$A,
    isSerializableHeaderValue: () => AE9,
    loadConfigsForDefaultMode: () => pU9,
    map: () => Ye1,
    resolveDefaultRuntimeConfig: () => tU9,
    resolvedPath: () => Ae1.resolvedPath,
    serializeDateTime: () => JE9,
    serializeFloat: () => WE9,
    take: () => ZE9,
    throwDefaultError: () => w$A,
    withBaseException: () => cU9
  });
  Ie1.exports = fU9(Ge1);
  var U$A = _$();
  var hU9 = class {
    constructor(A) {
      this.config = A;
      this.middlewareStack = U$A.constructStack();
    }
    static {
      T5(this, "Client");
    }
    send(A, B, Q) {
      let Z = typeof B !== "function" ? B : undefined;
      let G = typeof B === "function" ? B : Q;
      let Y = Z === undefined && this.config.cacheMiddleware === true;
      let I;
      if (Y) {
        if (!this.handlers) {
          this.handlers = new WeakMap();
        }
        let W = this.handlers;
        if (W.has(A.constructor)) {
          I = W.get(A.constructor);
        } else {
          I = A.resolveMiddleware(this.middlewareStack, this.config, Z);
          W.set(A.constructor, I);
        }
      } else {
        delete this.handlers;
        I = A.resolveMiddleware(this.middlewareStack, this.config, Z);
      }
      if (G) {
        I(A).then(W => G(null, W.output), W => G(W)).catch(() => {});
      } else {
        return I(A).then(W => W.output);
      }
    }
    destroy() {
      this.config?.requestHandler?.destroy?.();
      delete this.handlers;
    }
  };
  var Ae1 = j6();
  var Qe1 = bo1();
  var E$A = class {
    constructor() {
      this.middlewareStack = U$A.constructStack();
    }
    static {
      T5(this, "Command");
    }
    static classBuilder() {
      return new gU9();
    }
    resolveMiddlewareWithContext(A, B, Q, {
      middlewareFn: Z,
      clientName: G,
      commandName: Y,
      inputFilterSensitiveLog: I,
      outputFilterSensitiveLog: W,
      smithyContext: J,
      additionalContext: X,
      CommandCtor: F
    }) {
      for (let D of Z.bind(this)(F, A, B, Q)) {
        this.middlewareStack.use(D);
      }
      let V = A.concat(this.middlewareStack);
      let {
        logger: K
      } = B;
      let H = {
        logger: K,
        clientName: G,
        commandName: Y,
        inputFilterSensitiveLog: I,
        outputFilterSensitiveLog: W,
        [Qe1.SMITHY_CONTEXT_KEY]: {
          commandInstance: this,
          ...J
        },
        ...X
      };
      let {
        requestHandler: z
      } = B;
      return V.resolve(D => z.handle(D.request, Q || {}), H);
    }
  };
  var gU9 = class {
    constructor() {
      this._init = () => {};
      this._ep = {};
      this._middlewareFn = () => [];
      this._commandName = "";
      this._clientName = "";
      this._additionalContext = {};
      this._smithyContext = {};
      this._inputFilterSensitiveLog = A => A;
      this._outputFilterSensitiveLog = A => A;
      this._serializer = null;
      this._deserializer = null;
    }
    static {
      T5(this, "ClassBuilder");
    }
    init(A) {
      this._init = A;
    }
    ep(A) {
      this._ep = A;
      return this;
    }
    m(A) {
      this._middlewareFn = A;
      return this;
    }
    s(A, B, Q = {}) {
      this._smithyContext = {
        service: A,
        operation: B,
        ...Q
      };
      return this;
    }
    c(A = {}) {
      this._additionalContext = A;
      return this;
    }
    n(A, B) {
      this._clientName = A;
      this._commandName = B;
      return this;
    }
    f(A = Q => Q, B = Q => Q) {
      this._inputFilterSensitiveLog = A;
      this._outputFilterSensitiveLog = B;
      return this;
    }
    ser(A) {
      this._serializer = A;
      return this;
    }
    de(A) {
      this._deserializer = A;
      return this;
    }
    sc(A) {
      this._operationSchema = A;
      this._smithyContext.operationSchema = A;
      return this;
    }
    build() {
      let A = this;
      let B;
      return B = class extends E$A {
        constructor(...[Q]) {
          super();
          this.serialize = A._serializer;
          this.deserialize = A._deserializer;
          this.input = Q ?? {};
          A._init(this);
          this.schema = A._operationSchema;
        }
        static {
          T5(this, "CommandRef");
        }
        static getEndpointParameterInstructions() {
          return A._ep;
        }
        resolveMiddleware(Q, Z, G) {
          return this.resolveMiddlewareWithContext(Q, Z, G, {
            CommandCtor: B,
            middlewareFn: A._middlewareFn,
            clientName: A._clientName,
            commandName: A._commandName,
            inputFilterSensitiveLog: A._inputFilterSensitiveLog,
            outputFilterSensitiveLog: A._outputFilterSensitiveLog,
            smithyContext: A._smithyContext,
            additionalContext: A._additionalContext
          });
        }
      };
    }
  };
  var uU9 = "***SensitiveInformation***";
  var mU9 = T5((A, B) => {
    for (let Q of Object.keys(A)) {
      let Z = A[Q];
      let G = T5(async function (I, W, J) {
        let X = new Z(I);
        if (typeof W === "function") {
          this.send(X, W);
        } else if (typeof J === "function") {
          if (typeof W !== "object") {
            throw new Error(`Expected http options but got ${typeof W}`);
          }
          this.send(X, W || {}, J);
        } else {
          return this.send(X, W);
        }
      }, "methodImpl");
      let Y = (Q[0].toLowerCase() + Q.slice(1)).replace(/Command$/, "");
      B.prototype[Y] = G;
    }
  }, "createAggregatedClient");
  var dU9 = class A extends Error {
    static {
      T5(this, "ServiceException");
    }
    constructor(B) {
      super(B.message);
      Object.setPrototypeOf(this, Object.getPrototypeOf(this).constructor.prototype);
      this.name = B.name;
      this.$fault = B.$fault;
      this.$metadata = B.$metadata;
    }
    static isInstance(B) {
      if (!B) {
        return false;
      }
      let Q = B;
      return A.prototype.isPrototypeOf(Q) || Boolean(Q.$fault) && Boolean(Q.$metadata) && (Q.$fault === "client" || Q.$fault === "server");
    }
    static [Symbol.hasInstance](B) {
      if (!B) {
        return false;
      }
      let Q = B;
      if (this === A) {
        return A.isInstance(B);
      }
      if (A.isInstance(B)) {
        if (Q.name && this.name) {
          return this.prototype.isPrototypeOf(B) || Q.name === this.name;
        }
        return this.prototype.isPrototypeOf(B);
      }
      return false;
    }
  };
  var $$A = T5((A, B = {}) => {
    Object.entries(B).filter(([, Z]) => Z !== undefined).forEach(([Z, G]) => {
      if (A[Z] == null || A[Z] === "") {
        A[Z] = G;
      }
    });
    let Q = A.message || A.Message || "UnknownError";
    A.message = Q;
    delete A.Message;
    return A;
  }, "decorateServiceException");
  var w$A = T5(({
    output: A,
    parsedBody: B,
    exceptionCtor: Q,
    errorCode: Z
  }) => {
    let G = lU9(A);
    let Y = G.httpStatusCode ? G.httpStatusCode + "" : undefined;
    let I = new Q({
      name: B?.code || B?.Code || Z || Y || "UnknownError",
      $fault: "client",
      $metadata: G
    });
    throw $$A(I, B);
  }, "throwDefaultError");
  var cU9 = T5(A => {
    return ({
      output: B,
      parsedBody: Q,
      errorCode: Z
    }) => {
      w$A({
        output: B,
        parsedBody: Q,
        exceptionCtor: A,
        errorCode: Z
      });
    };
  }, "withBaseException");
  var lU9 = T5(A => ({
    httpStatusCode: A.statusCode,
    requestId: A.headers["x-amzn-requestid"] ?? A.headers["x-amzn-request-id"] ?? A.headers["x-amz-request-id"],
    extendedRequestId: A.headers["x-amz-id-2"],
    cfId: A.headers["x-amz-cf-id"]
  }), "deserializeMetadata");
  var pU9 = T5(A => {
    switch (A) {
      case "standard":
        return {
          retryMode: "standard",
          connectionTimeout: 3100
        };
      case "in-region":
        return {
          retryMode: "standard",
          connectionTimeout: 1100
        };
      case "cross-region":
        return {
          retryMode: "standard",
          connectionTimeout: 3100
        };
      case "mobile":
        return {
          retryMode: "standard",
          connectionTimeout: 30000
        };
      default:
        return {};
    }
  }, "loadConfigsForDefaultMode");
  var C$A = false;
  var iU9 = T5(A => {
    if (A && !C$A && parseInt(A.substring(1, A.indexOf("."))) < 16) {
      C$A = true;
    }
  }, "emitWarningIfUnsupportedVersion");
  var nU9 = T5(A => {
    let B = [];
    for (let Q in Qe1.AlgorithmId) {
      let Z = Qe1.AlgorithmId[Q];
      if (A[Z] === undefined) {
        continue;
      }
      B.push({
        algorithmId: () => Z,
        checksumConstructor: () => A[Z]
      });
    }
    return {
      addChecksumAlgorithm(Q) {
        B.push(Q);
      },
      checksumAlgorithms() {
        return B;
      }
    };
  }, "getChecksumConfiguration");
  var aU9 = T5(A => {
    let B = {};
    A.checksumAlgorithms().forEach(Q => {
      B[Q.algorithmId()] = Q.checksumConstructor();
    });
    return B;
  }, "resolveChecksumRuntimeConfig");
  var sU9 = T5(A => {
    return {
      setRetryStrategy(B) {
        A.retryStrategy = B;
      },
      retryStrategy() {
        return A.retryStrategy;
      }
    };
  }, "getRetryConfiguration");
  var rU9 = T5(A => {
    let B = {};
    B.retryStrategy = A.retryStrategy();
    return B;
  }, "resolveRetryRuntimeConfig");
  var q$A = T5(A => {
    return Object.assign(nU9(A), sU9(A));
  }, "getDefaultExtensionConfiguration");
  var oU9 = q$A;
  var tU9 = T5(A => {
    return Object.assign(aU9(A), rU9(A));
  }, "resolveDefaultRuntimeConfig");
  var eU9 = T5(A => Array.isArray(A) ? A : [A], "getArrayIfSingleItem");
  var N$A = T5(A => {
    for (let Q in A) {
      if (A.hasOwnProperty(Q) && A[Q]["#text"] !== undefined) {
        A[Q] = A[Q]["#text"];
      } else if (typeof A[Q] === "object" && A[Q] !== null) {
        A[Q] = N$A(A[Q]);
      }
    }
    return A;
  }, "getValueFromTextNode");
  var AE9 = T5(A => {
    return A != null;
  }, "isSerializableHeaderValue");
  var BE9 = class {
    static {
      T5(this, "NoOpLogger");
    }
    trace() {}
    debug() {}
    info() {}
    warn() {}
    error() {}
  };
  function Ye1(A, B, Q) {
    let Z;
    let G;
    let Y;
    if (typeof B === "undefined" && typeof Q === "undefined") {
      Z = {};
      Y = A;
    } else {
      Z = A;
      if (typeof B === "function") {
        G = B;
        Y = Q;
        return GE9(Z, G, Y);
      } else {
        Y = B;
      }
    }
    for (let I of Object.keys(Y)) {
      if (!Array.isArray(Y[I])) {
        Z[I] = Y[I];
        continue;
      }
      L$A(Z, null, Y, I);
    }
    return Z;
  }
  T5(Ye1, "map");
  var QE9 = T5(A => {
    let B = {};
    for (let [Q, Z] of Object.entries(A || {})) {
      B[Q] = [, Z];
    }
    return B;
  }, "convertMap");
  var ZE9 = T5((A, B) => {
    let Q = {};
    for (let Z in B) {
      L$A(Q, A, B, Z);
    }
    return Q;
  }, "take");
  var GE9 = T5((A, B, Q) => {
    return Ye1(A, Object.entries(Q).reduce((Z, [G, Y]) => {
      if (Array.isArray(Y)) {
        Z[G] = Y;
      } else if (typeof Y === "function") {
        Z[G] = [B, Y()];
      } else {
        Z[G] = [B, Y];
      }
      return Z;
    }, {}));
  }, "mapWithFilter");
  var L$A = T5((A, B, Q, Z) => {
    if (B !== null) {
      let I = Q[Z];
      if (typeof I === "function") {
        I = [, I];
      }
      let [W = YE9, J = IE9, X = Z] = I;
      if (typeof W === "function" && W(B[X]) || typeof W !== "function" && !!W) {
        A[Z] = J(B[X]);
      }
      return;
    }
    let [G, Y] = Q[Z];
    if (typeof Y === "function") {
      let I;
      let W = G === undefined && (I = Y()) != null;
      let J = typeof G === "function" && !!G(undefined) || typeof G !== "function" && !!G;
      if (W) {
        A[Z] = I;
      } else if (J) {
        A[Z] = Y();
      }
    } else {
      let I = G === undefined && Y != null;
      let W = typeof G === "function" && !!G(Y) || typeof G !== "function" && !!G;
      if (I || W) {
        A[Z] = Y;
      }
    }
  }, "applyInstruction");
  var YE9 = T5(A => A != null, "nonNullish");
  var IE9 = T5(A => A, "pass");
  var WE9 = T5(A => {
    if (A !== A) {
      return "NaN";
    }
    switch (A) {
      case Infinity:
        return "Infinity";
      case -Infinity:
        return "-Infinity";
      default:
        return A;
    }
  }, "serializeFloat");
  var JE9 = T5(A => A.toISOString().replace(".000Z", "Z"), "serializeDateTime");
  var Ze1 = T5(A => {
    if (A == null) {
      return {};
    }
    if (Array.isArray(A)) {
      return A.filter(B => B != null).map(Ze1);
    }
    if (typeof A === "object") {
      let B = {};
      for (let Q of Object.keys(A)) {
        if (A[Q] == null) {
          continue;
        }
        B[Q] = Ze1(A[Q]);
      }
      return B;
    }
    return A;
  }, "_json");
  bU9(Ge1, F6(), Ie1.exports);
}