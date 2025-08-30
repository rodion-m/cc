(qH8, ee1) => {
  var {
    defineProperty: GU1,
    getOwnPropertyDescriptor: cO9,
    getOwnPropertyNames: lO9
  } = Object;
  var pO9 = Object.prototype.hasOwnProperty;
  var P5 = (A, B) => GU1(A, "name", {
    value: B,
    configurable: true
  });
  var iO9 = (A, B) => {
    for (var Q in B) {
      GU1(A, Q, {
        get: B[Q],
        enumerable: true
      });
    }
  };
  var ae1 = (A, B, Q, Z) => {
    if (B && typeof B === "object" || typeof B === "function") {
      for (let G of lO9(B)) {
        if (!pO9.call(A, G) && G !== Q) {
          GU1(A, G, {
            get: () => B[G],
            enumerable: !(Z = cO9(B, G)) || Z.enumerable
          });
        }
      }
    }
    return A;
  };
  var nO9 = (A, B, Q) => {
    ae1(A, B, "default");
    return Q && ae1(Q, B, "default");
  };
  var aO9 = A => ae1(GU1({}, "__esModule", {
    value: true
  }), A);
  var oe1 = {};
  iO9(oe1, {
    Client: () => sO9,
    Command: () => fLA,
    NoOpLogger: () => KR9,
    SENSITIVE_STRING: () => oO9,
    ServiceException: () => eO9,
    _json: () => re1,
    collectBody: () => ne1.collectBody,
    convertMap: () => HR9,
    createAggregatedClient: () => tO9,
    decorateServiceException: () => hLA,
    emitWarningIfUnsupportedVersion: () => ZR9,
    extendedEncodeURIComponent: () => ne1.extendedEncodeURIComponent,
    getArrayIfSingleItem: () => FR9,
    getDefaultClientConfiguration: () => JR9,
    getDefaultExtensionConfiguration: () => uLA,
    getValueFromTextNode: () => mLA,
    isSerializableHeaderValue: () => VR9,
    loadConfigsForDefaultMode: () => QR9,
    map: () => te1,
    resolveDefaultRuntimeConfig: () => XR9,
    resolvedPath: () => ne1.resolvedPath,
    serializeDateTime: () => $R9,
    serializeFloat: () => ER9,
    take: () => zR9,
    throwDefaultError: () => gLA,
    withBaseException: () => AR9
  });
  ee1.exports = aO9(oe1);
  var bLA = _$();
  var sO9 = class {
    constructor(A) {
      this.config = A;
      this.middlewareStack = bLA.constructStack();
    }
    static {
      P5(this, "Client");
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
  var ne1 = j6();
  var se1 = xe1();
  var fLA = class {
    constructor() {
      this.middlewareStack = bLA.constructStack();
    }
    static {
      P5(this, "Command");
    }
    static classBuilder() {
      return new rO9();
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
        [se1.SMITHY_CONTEXT_KEY]: {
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
  var rO9 = class {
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
      P5(this, "ClassBuilder");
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
      return B = class extends fLA {
        constructor(...[Q]) {
          super();
          this.serialize = A._serializer;
          this.deserialize = A._deserializer;
          this.input = Q ?? {};
          A._init(this);
          this.schema = A._operationSchema;
        }
        static {
          P5(this, "CommandRef");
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
  var oO9 = "***SensitiveInformation***";
  var tO9 = P5((A, B) => {
    for (let Q of Object.keys(A)) {
      let Z = A[Q];
      let G = P5(async function (I, W, J) {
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
  var eO9 = class A extends Error {
    static {
      P5(this, "ServiceException");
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
  var hLA = P5((A, B = {}) => {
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
  var gLA = P5(({
    output: A,
    parsedBody: B,
    exceptionCtor: Q,
    errorCode: Z
  }) => {
    let G = BR9(A);
    let Y = G.httpStatusCode ? G.httpStatusCode + "" : undefined;
    let I = new Q({
      name: B?.code || B?.Code || Z || Y || "UnknownError",
      $fault: "client",
      $metadata: G
    });
    throw hLA(I, B);
  }, "throwDefaultError");
  var AR9 = P5(A => {
    return ({
      output: B,
      parsedBody: Q,
      errorCode: Z
    }) => {
      gLA({
        output: B,
        parsedBody: Q,
        exceptionCtor: A,
        errorCode: Z
      });
    };
  }, "withBaseException");
  var BR9 = P5(A => ({
    httpStatusCode: A.statusCode,
    requestId: A.headers["x-amzn-requestid"] ?? A.headers["x-amzn-request-id"] ?? A.headers["x-amz-request-id"],
    extendedRequestId: A.headers["x-amz-id-2"],
    cfId: A.headers["x-amz-cf-id"]
  }), "deserializeMetadata");
  var QR9 = P5(A => {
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
  var vLA = false;
  var ZR9 = P5(A => {
    if (A && !vLA && parseInt(A.substring(1, A.indexOf("."))) < 16) {
      vLA = true;
    }
  }, "emitWarningIfUnsupportedVersion");
  var GR9 = P5(A => {
    let B = [];
    for (let Q in se1.AlgorithmId) {
      let Z = se1.AlgorithmId[Q];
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
  var YR9 = P5(A => {
    let B = {};
    A.checksumAlgorithms().forEach(Q => {
      B[Q.algorithmId()] = Q.checksumConstructor();
    });
    return B;
  }, "resolveChecksumRuntimeConfig");
  var IR9 = P5(A => {
    return {
      setRetryStrategy(B) {
        A.retryStrategy = B;
      },
      retryStrategy() {
        return A.retryStrategy;
      }
    };
  }, "getRetryConfiguration");
  var WR9 = P5(A => {
    let B = {};
    B.retryStrategy = A.retryStrategy();
    return B;
  }, "resolveRetryRuntimeConfig");
  var uLA = P5(A => {
    return Object.assign(GR9(A), IR9(A));
  }, "getDefaultExtensionConfiguration");
  var JR9 = uLA;
  var XR9 = P5(A => {
    return Object.assign(YR9(A), WR9(A));
  }, "resolveDefaultRuntimeConfig");
  var FR9 = P5(A => Array.isArray(A) ? A : [A], "getArrayIfSingleItem");
  var mLA = P5(A => {
    for (let Q in A) {
      if (A.hasOwnProperty(Q) && A[Q]["#text"] !== undefined) {
        A[Q] = A[Q]["#text"];
      } else if (typeof A[Q] === "object" && A[Q] !== null) {
        A[Q] = mLA(A[Q]);
      }
    }
    return A;
  }, "getValueFromTextNode");
  var VR9 = P5(A => {
    return A != null;
  }, "isSerializableHeaderValue");
  var KR9 = class {
    static {
      P5(this, "NoOpLogger");
    }
    trace() {}
    debug() {}
    info() {}
    warn() {}
    error() {}
  };
  function te1(A, B, Q) {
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
        return DR9(Z, G, Y);
      } else {
        Y = B;
      }
    }
    for (let I of Object.keys(Y)) {
      if (!Array.isArray(Y[I])) {
        Z[I] = Y[I];
        continue;
      }
      dLA(Z, null, Y, I);
    }
    return Z;
  }
  P5(te1, "map");
  var HR9 = P5(A => {
    let B = {};
    for (let [Q, Z] of Object.entries(A || {})) {
      B[Q] = [, Z];
    }
    return B;
  }, "convertMap");
  var zR9 = P5((A, B) => {
    let Q = {};
    for (let Z in B) {
      dLA(Q, A, B, Z);
    }
    return Q;
  }, "take");
  var DR9 = P5((A, B, Q) => {
    return te1(A, Object.entries(Q).reduce((Z, [G, Y]) => {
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
  var dLA = P5((A, B, Q, Z) => {
    if (B !== null) {
      let I = Q[Z];
      if (typeof I === "function") {
        I = [, I];
      }
      let [W = CR9, J = UR9, X = Z] = I;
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
  var CR9 = P5(A => A != null, "nonNullish");
  var UR9 = P5(A => A, "pass");
  var ER9 = P5(A => {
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
  var $R9 = P5(A => A.toISOString().replace(".000Z", "Z"), "serializeDateTime");
  var re1 = P5(A => {
    if (A == null) {
      return {};
    }
    if (Array.isArray(A)) {
      return A.filter(B => B != null).map(re1);
    }
    if (typeof A === "object") {
      let B = {};
      for (let Q of Object.keys(A)) {
        if (A[Q] == null) {
          continue;
        }
        B[Q] = re1(A[Q]);
      }
      return B;
    }
    return A;
  }, "_json");
  nO9(oe1, F6(), ee1.exports);
}