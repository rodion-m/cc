(tM8, L70) => {
  var {
    defineProperty: eN1,
    getOwnPropertyDescriptor: CO4,
    getOwnPropertyNames: UO4
  } = Object;
  var EO4 = Object.prototype.hasOwnProperty;
  var j5 = (A, B) => eN1(A, "name", {
    value: B,
    configurable: true
  });
  var $O4 = (A, B) => {
    for (var Q in B) {
      eN1(A, Q, {
        get: B[Q],
        enumerable: true
      });
    }
  };
  var E70 = (A, B, Q, Z) => {
    if (B && typeof B === "object" || typeof B === "function") {
      for (let G of UO4(B)) {
        if (!EO4.call(A, G) && G !== Q) {
          eN1(A, G, {
            get: () => B[G],
            enumerable: !(Z = CO4(B, G)) || Z.enumerable
          });
        }
      }
    }
    return A;
  };
  var wO4 = (A, B, Q) => {
    E70(A, B, "default");
    return Q && E70(Q, B, "default");
  };
  var qO4 = A => E70(eN1({}, "__esModule", {
    value: true
  }), A);
  var q70 = {};
  $O4(q70, {
    Client: () => NO4,
    Command: () => dY2,
    NoOpLogger: () => gO4,
    SENSITIVE_STRING: () => MO4,
    ServiceException: () => RO4,
    _json: () => w70,
    collectBody: () => U70.collectBody,
    convertMap: () => uO4,
    createAggregatedClient: () => OO4,
    decorateServiceException: () => cY2,
    emitWarningIfUnsupportedVersion: () => jO4,
    extendedEncodeURIComponent: () => U70.extendedEncodeURIComponent,
    getArrayIfSingleItem: () => fO4,
    getDefaultClientConfiguration: () => vO4,
    getDefaultExtensionConfiguration: () => pY2,
    getValueFromTextNode: () => iY2,
    isSerializableHeaderValue: () => hO4,
    loadConfigsForDefaultMode: () => SO4,
    map: () => N70,
    resolveDefaultRuntimeConfig: () => bO4,
    resolvedPath: () => U70.resolvedPath,
    serializeDateTime: () => iO4,
    serializeFloat: () => pO4,
    take: () => mO4,
    throwDefaultError: () => lY2,
    withBaseException: () => TO4
  });
  L70.exports = qO4(q70);
  var mY2 = _$();
  var NO4 = class {
    constructor(A) {
      this.config = A;
      this.middlewareStack = mY2.constructStack();
    }
    static {
      j5(this, "Client");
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
  var U70 = j6();
  var $70 = r80();
  var dY2 = class {
    constructor() {
      this.middlewareStack = mY2.constructStack();
    }
    static {
      j5(this, "Command");
    }
    static classBuilder() {
      return new LO4();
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
        [$70.SMITHY_CONTEXT_KEY]: {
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
  var LO4 = class {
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
      j5(this, "ClassBuilder");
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
      return B = class extends dY2 {
        constructor(...[Q]) {
          super();
          this.serialize = A._serializer;
          this.deserialize = A._deserializer;
          this.input = Q ?? {};
          A._init(this);
          this.schema = A._operationSchema;
        }
        static {
          j5(this, "CommandRef");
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
  var MO4 = "***SensitiveInformation***";
  var OO4 = j5((A, B) => {
    for (let Q of Object.keys(A)) {
      let Z = A[Q];
      let G = j5(async function (I, W, J) {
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
  var RO4 = class A extends Error {
    static {
      j5(this, "ServiceException");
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
  var cY2 = j5((A, B = {}) => {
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
  var lY2 = j5(({
    output: A,
    parsedBody: B,
    exceptionCtor: Q,
    errorCode: Z
  }) => {
    let G = PO4(A);
    let Y = G.httpStatusCode ? G.httpStatusCode + "" : undefined;
    let I = new Q({
      name: B?.code || B?.Code || Z || Y || "UnknownError",
      $fault: "client",
      $metadata: G
    });
    throw cY2(I, B);
  }, "throwDefaultError");
  var TO4 = j5(A => {
    return ({
      output: B,
      parsedBody: Q,
      errorCode: Z
    }) => {
      lY2({
        output: B,
        parsedBody: Q,
        exceptionCtor: A,
        errorCode: Z
      });
    };
  }, "withBaseException");
  var PO4 = j5(A => ({
    httpStatusCode: A.statusCode,
    requestId: A.headers["x-amzn-requestid"] ?? A.headers["x-amzn-request-id"] ?? A.headers["x-amz-request-id"],
    extendedRequestId: A.headers["x-amz-id-2"],
    cfId: A.headers["x-amz-cf-id"]
  }), "deserializeMetadata");
  var SO4 = j5(A => {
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
  var uY2 = false;
  var jO4 = j5(A => {
    if (A && !uY2 && parseInt(A.substring(1, A.indexOf("."))) < 16) {
      uY2 = true;
    }
  }, "emitWarningIfUnsupportedVersion");
  var yO4 = j5(A => {
    let B = [];
    for (let Q in $70.AlgorithmId) {
      let Z = $70.AlgorithmId[Q];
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
  var kO4 = j5(A => {
    let B = {};
    A.checksumAlgorithms().forEach(Q => {
      B[Q.algorithmId()] = Q.checksumConstructor();
    });
    return B;
  }, "resolveChecksumRuntimeConfig");
  var _O4 = j5(A => {
    return {
      setRetryStrategy(B) {
        A.retryStrategy = B;
      },
      retryStrategy() {
        return A.retryStrategy;
      }
    };
  }, "getRetryConfiguration");
  var xO4 = j5(A => {
    let B = {};
    B.retryStrategy = A.retryStrategy();
    return B;
  }, "resolveRetryRuntimeConfig");
  var pY2 = j5(A => {
    return Object.assign(yO4(A), _O4(A));
  }, "getDefaultExtensionConfiguration");
  var vO4 = pY2;
  var bO4 = j5(A => {
    return Object.assign(kO4(A), xO4(A));
  }, "resolveDefaultRuntimeConfig");
  var fO4 = j5(A => Array.isArray(A) ? A : [A], "getArrayIfSingleItem");
  var iY2 = j5(A => {
    for (let Q in A) {
      if (A.hasOwnProperty(Q) && A[Q]["#text"] !== undefined) {
        A[Q] = A[Q]["#text"];
      } else if (typeof A[Q] === "object" && A[Q] !== null) {
        A[Q] = iY2(A[Q]);
      }
    }
    return A;
  }, "getValueFromTextNode");
  var hO4 = j5(A => {
    return A != null;
  }, "isSerializableHeaderValue");
  var gO4 = class {
    static {
      j5(this, "NoOpLogger");
    }
    trace() {}
    debug() {}
    info() {}
    warn() {}
    error() {}
  };
  function N70(A, B, Q) {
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
        return dO4(Z, G, Y);
      } else {
        Y = B;
      }
    }
    for (let I of Object.keys(Y)) {
      if (!Array.isArray(Y[I])) {
        Z[I] = Y[I];
        continue;
      }
      nY2(Z, null, Y, I);
    }
    return Z;
  }
  j5(N70, "map");
  var uO4 = j5(A => {
    let B = {};
    for (let [Q, Z] of Object.entries(A || {})) {
      B[Q] = [, Z];
    }
    return B;
  }, "convertMap");
  var mO4 = j5((A, B) => {
    let Q = {};
    for (let Z in B) {
      nY2(Q, A, B, Z);
    }
    return Q;
  }, "take");
  var dO4 = j5((A, B, Q) => {
    return N70(A, Object.entries(Q).reduce((Z, [G, Y]) => {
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
  var nY2 = j5((A, B, Q, Z) => {
    if (B !== null) {
      let I = Q[Z];
      if (typeof I === "function") {
        I = [, I];
      }
      let [W = cO4, J = lO4, X = Z] = I;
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
  var cO4 = j5(A => A != null, "nonNullish");
  var lO4 = j5(A => A, "pass");
  var pO4 = j5(A => {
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
  var iO4 = j5(A => A.toISOString().replace(".000Z", "Z"), "serializeDateTime");
  var w70 = j5(A => {
    if (A == null) {
      return {};
    }
    if (Array.isArray(A)) {
      return A.filter(B => B != null).map(w70);
    }
    if (typeof A === "object") {
      let B = {};
      for (let Q of Object.keys(A)) {
        if (A[Q] == null) {
          continue;
        }
        B[Q] = w70(A[Q]);
      }
      return B;
    }
    return A;
  }, "_json");
  wO4(q70, F6(), L70.exports);
}