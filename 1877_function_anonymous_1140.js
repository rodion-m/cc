(vN8, M60) => {
  var {
    defineProperty: aq1,
    getOwnPropertyDescriptor: gV4,
    getOwnPropertyNames: uV4
  } = Object;
  var mV4 = Object.prototype.hasOwnProperty;
  var S5 = (A, B) => aq1(A, "name", {
    value: B,
    configurable: true
  });
  var dV4 = (A, B) => {
    for (var Q in B) {
      aq1(A, Q, {
        get: B[Q],
        enumerable: true
      });
    }
  };
  var $60 = (A, B, Q, Z) => {
    if (B && typeof B === "object" || typeof B === "function") {
      for (let G of uV4(B)) {
        if (!mV4.call(A, G) && G !== Q) {
          aq1(A, G, {
            get: () => B[G],
            enumerable: !(Z = gV4(B, G)) || Z.enumerable
          });
        }
      }
    }
    return A;
  };
  var cV4 = (A, B, Q) => {
    $60(A, B, "default");
    return Q && $60(Q, B, "default");
  };
  var lV4 = A => $60(aq1({}, "__esModule", {
    value: true
  }), A);
  var N60 = {};
  dV4(N60, {
    Client: () => pV4,
    Command: () => BQ2,
    NoOpLogger: () => JK4,
    SENSITIVE_STRING: () => nV4,
    ServiceException: () => sV4,
    _json: () => q60,
    collectBody: () => E60.collectBody,
    convertMap: () => XK4,
    createAggregatedClient: () => aV4,
    decorateServiceException: () => QQ2,
    emitWarningIfUnsupportedVersion: () => eV4,
    extendedEncodeURIComponent: () => E60.extendedEncodeURIComponent,
    getArrayIfSingleItem: () => IK4,
    getDefaultClientConfiguration: () => GK4,
    getDefaultExtensionConfiguration: () => GQ2,
    getValueFromTextNode: () => YQ2,
    isSerializableHeaderValue: () => WK4,
    loadConfigsForDefaultMode: () => tV4,
    map: () => L60,
    resolveDefaultRuntimeConfig: () => YK4,
    resolvedPath: () => E60.resolvedPath,
    serializeDateTime: () => DK4,
    serializeFloat: () => zK4,
    take: () => FK4,
    throwDefaultError: () => ZQ2,
    withBaseException: () => rV4
  });
  M60.exports = lV4(N60);
  var AQ2 = _$();
  var pV4 = class {
    constructor(A) {
      this.config = A;
      this.middlewareStack = AQ2.constructStack();
    }
    static {
      S5(this, "Client");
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
  var E60 = j6();
  var w60 = o40();
  var BQ2 = class {
    constructor() {
      this.middlewareStack = AQ2.constructStack();
    }
    static {
      S5(this, "Command");
    }
    static classBuilder() {
      return new iV4();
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
        [w60.SMITHY_CONTEXT_KEY]: {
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
  var iV4 = class {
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
      S5(this, "ClassBuilder");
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
      return B = class extends BQ2 {
        constructor(...[Q]) {
          super();
          this.serialize = A._serializer;
          this.deserialize = A._deserializer;
          this.input = Q ?? {};
          A._init(this);
          this.schema = A._operationSchema;
        }
        static {
          S5(this, "CommandRef");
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
  var nV4 = "***SensitiveInformation***";
  var aV4 = S5((A, B) => {
    for (let Q of Object.keys(A)) {
      let Z = A[Q];
      let G = S5(async function (I, W, J) {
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
  var sV4 = class A extends Error {
    static {
      S5(this, "ServiceException");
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
  var QQ2 = S5((A, B = {}) => {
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
  var ZQ2 = S5(({
    output: A,
    parsedBody: B,
    exceptionCtor: Q,
    errorCode: Z
  }) => {
    let G = oV4(A);
    let Y = G.httpStatusCode ? G.httpStatusCode + "" : undefined;
    let I = new Q({
      name: B?.code || B?.Code || Z || Y || "UnknownError",
      $fault: "client",
      $metadata: G
    });
    throw QQ2(I, B);
  }, "throwDefaultError");
  var rV4 = S5(A => {
    return ({
      output: B,
      parsedBody: Q,
      errorCode: Z
    }) => {
      ZQ2({
        output: B,
        parsedBody: Q,
        exceptionCtor: A,
        errorCode: Z
      });
    };
  }, "withBaseException");
  var oV4 = S5(A => ({
    httpStatusCode: A.statusCode,
    requestId: A.headers["x-amzn-requestid"] ?? A.headers["x-amzn-request-id"] ?? A.headers["x-amz-request-id"],
    extendedRequestId: A.headers["x-amz-id-2"],
    cfId: A.headers["x-amz-cf-id"]
  }), "deserializeMetadata");
  var tV4 = S5(A => {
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
  var eB2 = false;
  var eV4 = S5(A => {
    if (A && !eB2 && parseInt(A.substring(1, A.indexOf("."))) < 16) {
      eB2 = true;
    }
  }, "emitWarningIfUnsupportedVersion");
  var AK4 = S5(A => {
    let B = [];
    for (let Q in w60.AlgorithmId) {
      let Z = w60.AlgorithmId[Q];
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
  var BK4 = S5(A => {
    let B = {};
    A.checksumAlgorithms().forEach(Q => {
      B[Q.algorithmId()] = Q.checksumConstructor();
    });
    return B;
  }, "resolveChecksumRuntimeConfig");
  var QK4 = S5(A => {
    return {
      setRetryStrategy(B) {
        A.retryStrategy = B;
      },
      retryStrategy() {
        return A.retryStrategy;
      }
    };
  }, "getRetryConfiguration");
  var ZK4 = S5(A => {
    let B = {};
    B.retryStrategy = A.retryStrategy();
    return B;
  }, "resolveRetryRuntimeConfig");
  var GQ2 = S5(A => {
    return Object.assign(AK4(A), QK4(A));
  }, "getDefaultExtensionConfiguration");
  var GK4 = GQ2;
  var YK4 = S5(A => {
    return Object.assign(BK4(A), ZK4(A));
  }, "resolveDefaultRuntimeConfig");
  var IK4 = S5(A => Array.isArray(A) ? A : [A], "getArrayIfSingleItem");
  var YQ2 = S5(A => {
    for (let Q in A) {
      if (A.hasOwnProperty(Q) && A[Q]["#text"] !== undefined) {
        A[Q] = A[Q]["#text"];
      } else if (typeof A[Q] === "object" && A[Q] !== null) {
        A[Q] = YQ2(A[Q]);
      }
    }
    return A;
  }, "getValueFromTextNode");
  var WK4 = S5(A => {
    return A != null;
  }, "isSerializableHeaderValue");
  var JK4 = class {
    static {
      S5(this, "NoOpLogger");
    }
    trace() {}
    debug() {}
    info() {}
    warn() {}
    error() {}
  };
  function L60(A, B, Q) {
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
        return VK4(Z, G, Y);
      } else {
        Y = B;
      }
    }
    for (let I of Object.keys(Y)) {
      if (!Array.isArray(Y[I])) {
        Z[I] = Y[I];
        continue;
      }
      IQ2(Z, null, Y, I);
    }
    return Z;
  }
  S5(L60, "map");
  var XK4 = S5(A => {
    let B = {};
    for (let [Q, Z] of Object.entries(A || {})) {
      B[Q] = [, Z];
    }
    return B;
  }, "convertMap");
  var FK4 = S5((A, B) => {
    let Q = {};
    for (let Z in B) {
      IQ2(Q, A, B, Z);
    }
    return Q;
  }, "take");
  var VK4 = S5((A, B, Q) => {
    return L60(A, Object.entries(Q).reduce((Z, [G, Y]) => {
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
  var IQ2 = S5((A, B, Q, Z) => {
    if (B !== null) {
      let I = Q[Z];
      if (typeof I === "function") {
        I = [, I];
      }
      let [W = KK4, J = HK4, X = Z] = I;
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
  var KK4 = S5(A => A != null, "nonNullish");
  var HK4 = S5(A => A, "pass");
  var zK4 = S5(A => {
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
  var DK4 = S5(A => A.toISOString().replace(".000Z", "Z"), "serializeDateTime");
  var q60 = S5(A => {
    if (A == null) {
      return {};
    }
    if (Array.isArray(A)) {
      return A.filter(B => B != null).map(q60);
    }
    if (typeof A === "object") {
      let B = {};
      for (let Q of Object.keys(A)) {
        if (A[Q] == null) {
          continue;
        }
        B[Q] = q60(A[Q]);
      }
      return B;
    }
    return A;
  }, "_json");
  cV4(N60, F6(), M60.exports);
}