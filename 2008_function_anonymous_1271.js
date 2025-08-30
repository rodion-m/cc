(HT8, LZ0) => {
  var {
    defineProperty: gL1,
    getOwnPropertyDescriptor: ib4,
    getOwnPropertyNames: nb4
  } = Object;
  var ab4 = Object.prototype.hasOwnProperty;
  var y5 = (A, B) => gL1(A, "name", {
    value: B,
    configurable: true
  });
  var sb4 = (A, B) => {
    for (var Q in B) {
      gL1(A, Q, {
        get: B[Q],
        enumerable: true
      });
    }
  };
  var EZ0 = (A, B, Q, Z) => {
    if (B && typeof B === "object" || typeof B === "function") {
      for (let G of nb4(B)) {
        if (!ab4.call(A, G) && G !== Q) {
          gL1(A, G, {
            get: () => B[G],
            enumerable: !(Z = ib4(B, G)) || Z.enumerable
          });
        }
      }
    }
    return A;
  };
  var rb4 = (A, B, Q) => {
    EZ0(A, B, "default");
    return Q && EZ0(Q, B, "default");
  };
  var ob4 = A => EZ0(gL1({}, "__esModule", {
    value: true
  }), A);
  var qZ0 = {};
  sb4(qZ0, {
    Client: () => tb4,
    Command: () => Vz2,
    NoOpLogger: () => Df4,
    SENSITIVE_STRING: () => Af4,
    ServiceException: () => Qf4,
    _json: () => wZ0,
    collectBody: () => UZ0.collectBody,
    convertMap: () => Cf4,
    createAggregatedClient: () => Bf4,
    decorateServiceException: () => Kz2,
    emitWarningIfUnsupportedVersion: () => If4,
    extendedEncodeURIComponent: () => UZ0.extendedEncodeURIComponent,
    getArrayIfSingleItem: () => Hf4,
    getDefaultClientConfiguration: () => Vf4,
    getDefaultExtensionConfiguration: () => zz2,
    getValueFromTextNode: () => Dz2,
    isSerializableHeaderValue: () => zf4,
    loadConfigsForDefaultMode: () => Yf4,
    map: () => NZ0,
    resolveDefaultRuntimeConfig: () => Kf4,
    resolvedPath: () => UZ0.resolvedPath,
    serializeDateTime: () => Nf4,
    serializeFloat: () => qf4,
    take: () => Uf4,
    throwDefaultError: () => Hz2,
    withBaseException: () => Zf4
  });
  LZ0.exports = ob4(qZ0);
  var Fz2 = _$();
  var tb4 = class {
    constructor(A) {
      this.config = A;
      this.middlewareStack = Fz2.constructStack();
    }
    static {
      y5(this, "Client");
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
  var UZ0 = j6();
  var $Z0 = CZ0();
  var Vz2 = class {
    constructor() {
      this.middlewareStack = Fz2.constructStack();
    }
    static {
      y5(this, "Command");
    }
    static classBuilder() {
      return new eb4();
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
        [$Z0.SMITHY_CONTEXT_KEY]: {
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
  var eb4 = class {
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
      y5(this, "ClassBuilder");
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
      return B = class extends Vz2 {
        constructor(...[Q]) {
          super();
          this.serialize = A._serializer;
          this.deserialize = A._deserializer;
          this.input = Q ?? {};
          A._init(this);
          this.schema = A._operationSchema;
        }
        static {
          y5(this, "CommandRef");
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
  var Af4 = "***SensitiveInformation***";
  var Bf4 = y5((A, B) => {
    for (let Q of Object.keys(A)) {
      let Z = A[Q];
      let G = y5(async function (I, W, J) {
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
  var Qf4 = class A extends Error {
    static {
      y5(this, "ServiceException");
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
  var Kz2 = y5((A, B = {}) => {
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
  var Hz2 = y5(({
    output: A,
    parsedBody: B,
    exceptionCtor: Q,
    errorCode: Z
  }) => {
    let G = Gf4(A);
    let Y = G.httpStatusCode ? G.httpStatusCode + "" : undefined;
    let I = new Q({
      name: B?.code || B?.Code || Z || Y || "UnknownError",
      $fault: "client",
      $metadata: G
    });
    throw Kz2(I, B);
  }, "throwDefaultError");
  var Zf4 = y5(A => {
    return ({
      output: B,
      parsedBody: Q,
      errorCode: Z
    }) => {
      Hz2({
        output: B,
        parsedBody: Q,
        exceptionCtor: A,
        errorCode: Z
      });
    };
  }, "withBaseException");
  var Gf4 = y5(A => ({
    httpStatusCode: A.statusCode,
    requestId: A.headers["x-amzn-requestid"] ?? A.headers["x-amzn-request-id"] ?? A.headers["x-amz-request-id"],
    extendedRequestId: A.headers["x-amz-id-2"],
    cfId: A.headers["x-amz-cf-id"]
  }), "deserializeMetadata");
  var Yf4 = y5(A => {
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
  var Xz2 = false;
  var If4 = y5(A => {
    if (A && !Xz2 && parseInt(A.substring(1, A.indexOf("."))) < 16) {
      Xz2 = true;
    }
  }, "emitWarningIfUnsupportedVersion");
  var Wf4 = y5(A => {
    let B = [];
    for (let Q in $Z0.AlgorithmId) {
      let Z = $Z0.AlgorithmId[Q];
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
  var Jf4 = y5(A => {
    let B = {};
    A.checksumAlgorithms().forEach(Q => {
      B[Q.algorithmId()] = Q.checksumConstructor();
    });
    return B;
  }, "resolveChecksumRuntimeConfig");
  var Xf4 = y5(A => {
    return {
      setRetryStrategy(B) {
        A.retryStrategy = B;
      },
      retryStrategy() {
        return A.retryStrategy;
      }
    };
  }, "getRetryConfiguration");
  var Ff4 = y5(A => {
    let B = {};
    B.retryStrategy = A.retryStrategy();
    return B;
  }, "resolveRetryRuntimeConfig");
  var zz2 = y5(A => {
    return Object.assign(Wf4(A), Xf4(A));
  }, "getDefaultExtensionConfiguration");
  var Vf4 = zz2;
  var Kf4 = y5(A => {
    return Object.assign(Jf4(A), Ff4(A));
  }, "resolveDefaultRuntimeConfig");
  var Hf4 = y5(A => Array.isArray(A) ? A : [A], "getArrayIfSingleItem");
  var Dz2 = y5(A => {
    for (let Q in A) {
      if (A.hasOwnProperty(Q) && A[Q]["#text"] !== undefined) {
        A[Q] = A[Q]["#text"];
      } else if (typeof A[Q] === "object" && A[Q] !== null) {
        A[Q] = Dz2(A[Q]);
      }
    }
    return A;
  }, "getValueFromTextNode");
  var zf4 = y5(A => {
    return A != null;
  }, "isSerializableHeaderValue");
  var Df4 = class {
    static {
      y5(this, "NoOpLogger");
    }
    trace() {}
    debug() {}
    info() {}
    warn() {}
    error() {}
  };
  function NZ0(A, B, Q) {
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
        return Ef4(Z, G, Y);
      } else {
        Y = B;
      }
    }
    for (let I of Object.keys(Y)) {
      if (!Array.isArray(Y[I])) {
        Z[I] = Y[I];
        continue;
      }
      Cz2(Z, null, Y, I);
    }
    return Z;
  }
  y5(NZ0, "map");
  var Cf4 = y5(A => {
    let B = {};
    for (let [Q, Z] of Object.entries(A || {})) {
      B[Q] = [, Z];
    }
    return B;
  }, "convertMap");
  var Uf4 = y5((A, B) => {
    let Q = {};
    for (let Z in B) {
      Cz2(Q, A, B, Z);
    }
    return Q;
  }, "take");
  var Ef4 = y5((A, B, Q) => {
    return NZ0(A, Object.entries(Q).reduce((Z, [G, Y]) => {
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
  var Cz2 = y5((A, B, Q, Z) => {
    if (B !== null) {
      let I = Q[Z];
      if (typeof I === "function") {
        I = [, I];
      }
      let [W = $f4, J = wf4, X = Z] = I;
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
  var $f4 = y5(A => A != null, "nonNullish");
  var wf4 = y5(A => A, "pass");
  var qf4 = y5(A => {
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
  var Nf4 = y5(A => A.toISOString().replace(".000Z", "Z"), "serializeDateTime");
  var wZ0 = y5(A => {
    if (A == null) {
      return {};
    }
    if (Array.isArray(A)) {
      return A.filter(B => B != null).map(wZ0);
    }
    if (typeof A === "object") {
      let B = {};
      for (let Q of Object.keys(A)) {
        if (A[Q] == null) {
          continue;
        }
        B[Q] = wZ0(A[Q]);
      }
      return B;
    }
    return A;
  }, "_json");
  rb4(qZ0, F6(), LZ0.exports);
}