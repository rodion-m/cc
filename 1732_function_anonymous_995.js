(mU8, CdA) => {
  var {
    defineProperty: H$1,
    getOwnPropertyDescriptor: at9,
    getOwnPropertyNames: st9
  } = Object;
  var rt9 = Object.prototype.hasOwnProperty;
  var k2 = (A, B) => H$1(A, "name", {
    value: B,
    configurable: true
  });
  var ot9 = (A, B) => {
    for (var Q in B) {
      H$1(A, Q, {
        get: B[Q],
        enumerable: true
      });
    }
  };
  var tt9 = (A, B, Q, Z) => {
    if (B && typeof B === "object" || typeof B === "function") {
      for (let G of st9(B)) {
        if (!rt9.call(A, G) && G !== Q) {
          H$1(A, G, {
            get: () => B[G],
            enumerable: !(Z = at9(B, G)) || Z.enumerable
          });
        }
      }
    }
    return A;
  };
  var et9 = A => tt9(H$1({}, "__esModule", {
    value: true
  }), A);
  var AdA = {};
  ot9(AdA, {
    Client: () => Ae9,
    Command: () => QdA,
    LazyJsonString: () => ih,
    NoOpLogger: () => re9,
    SENSITIVE_STRING: () => Qe9,
    ServiceException: () => fe9,
    _json: () => r20,
    collectBody: () => l20.collectBody,
    convertMap: () => oe9,
    createAggregatedClient: () => Ze9,
    dateToUtcString: () => JdA,
    decorateServiceException: () => XdA,
    emitWarningIfUnsupportedVersion: () => me9,
    expectBoolean: () => Ye9,
    expectByte: () => s20,
    expectFloat32: () => V$1,
    expectInt: () => We9,
    expectInt32: () => n20,
    expectLong: () => y41,
    expectNonNull: () => Xe9,
    expectNumber: () => j41,
    expectObject: () => ZdA,
    expectShort: () => a20,
    expectString: () => Fe9,
    expectUnion: () => Ve9,
    extendedEncodeURIComponent: () => l20.extendedEncodeURIComponent,
    getArrayIfSingleItem: () => ae9,
    getDefaultClientConfiguration: () => ie9,
    getDefaultExtensionConfiguration: () => VdA,
    getValueFromTextNode: () => KdA,
    handleFloat: () => ze9,
    isSerializableHeaderValue: () => se9,
    limitedParseDouble: () => e20,
    limitedParseFloat: () => De9,
    limitedParseFloat32: () => Ce9,
    loadConfigsForDefaultMode: () => ue9,
    logger: () => k41,
    map: () => BB0,
    parseBoolean: () => Ge9,
    parseEpochTimestamp: () => Pe9,
    parseRfc3339DateTime: () => qe9,
    parseRfc3339DateTimeWithOffset: () => Le9,
    parseRfc7231DateTime: () => Te9,
    quoteHeader: () => zdA,
    resolveDefaultRuntimeConfig: () => ne9,
    resolvedPath: () => l20.resolvedPath,
    serializeDateTime: () => Z14,
    serializeFloat: () => Q14,
    splitEvery: () => DdA,
    splitHeader: () => G14,
    strictParseByte: () => WdA,
    strictParseDouble: () => t20,
    strictParseFloat: () => Ke9,
    strictParseFloat32: () => GdA,
    strictParseInt: () => Ue9,
    strictParseInt32: () => Ee9,
    strictParseLong: () => IdA,
    strictParseShort: () => Ja,
    take: () => te9,
    throwDefaultError: () => FdA,
    withBaseException: () => he9
  });
  CdA.exports = et9(AdA);
  var BdA = _$();
  var Ae9 = class {
    constructor(A) {
      this.config = A;
      this.middlewareStack = BdA.constructStack();
    }
    static {
      k2(this, "Client");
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
  var l20 = j6();
  var i20 = c20();
  var QdA = class {
    constructor() {
      this.middlewareStack = BdA.constructStack();
    }
    static {
      k2(this, "Command");
    }
    static classBuilder() {
      return new Be9();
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
        [i20.SMITHY_CONTEXT_KEY]: {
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
  var Be9 = class {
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
      k2(this, "ClassBuilder");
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
    build() {
      let A = this;
      let B;
      return B = class extends QdA {
        constructor(...[Q]) {
          super();
          this.serialize = A._serializer;
          this.deserialize = A._deserializer;
          this.input = Q ?? {};
          A._init(this);
        }
        static {
          k2(this, "CommandRef");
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
  var Qe9 = "***SensitiveInformation***";
  var Ze9 = k2((A, B) => {
    for (let Q of Object.keys(A)) {
      let Z = A[Q];
      let G = k2(async function (I, W, J) {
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
  var Ge9 = k2(A => {
    switch (A) {
      case "true":
        return true;
      case "false":
        return false;
      default:
        throw new Error(`Unable to parse boolean value "${A}"`);
    }
  }, "parseBoolean");
  var Ye9 = k2(A => {
    if (A === null || A === undefined) {
      return;
    }
    if (typeof A === "number") {
      if (A === 0 || A === 1) {
        k41.warn(K$1(`Expected boolean, got ${typeof A}: ${A}`));
      }
      if (A === 0) {
        return false;
      }
      if (A === 1) {
        return true;
      }
    }
    if (typeof A === "string") {
      let B = A.toLowerCase();
      if (B === "false" || B === "true") {
        k41.warn(K$1(`Expected boolean, got ${typeof A}: ${A}`));
      }
      if (B === "false") {
        return false;
      }
      if (B === "true") {
        return true;
      }
    }
    if (typeof A === "boolean") {
      return A;
    }
    throw new TypeError(`Expected boolean, got ${typeof A}: ${A}`);
  }, "expectBoolean");
  var j41 = k2(A => {
    if (A === null || A === undefined) {
      return;
    }
    if (typeof A === "string") {
      let B = parseFloat(A);
      if (!Number.isNaN(B)) {
        if (String(B) !== String(A)) {
          k41.warn(K$1(`Expected number but observed string: ${A}`));
        }
        return B;
      }
    }
    if (typeof A === "number") {
      return A;
    }
    throw new TypeError(`Expected number, got ${typeof A}: ${A}`);
  }, "expectNumber");
  var Ie9 = Math.ceil(3.4028234663852886e+38);
  var V$1 = k2(A => {
    let B = j41(A);
    if (B !== undefined && !Number.isNaN(B) && B !== Infinity && B !== -Infinity) {
      if (Math.abs(B) > Ie9) {
        throw new TypeError(`Expected 32-bit float, got ${A}`);
      }
    }
    return B;
  }, "expectFloat32");
  var y41 = k2(A => {
    if (A === null || A === undefined) {
      return;
    }
    if (Number.isInteger(A) && !Number.isNaN(A)) {
      return A;
    }
    throw new TypeError(`Expected integer, got ${typeof A}: ${A}`);
  }, "expectLong");
  var We9 = y41;
  var n20 = k2(A => o20(A, 32), "expectInt32");
  var a20 = k2(A => o20(A, 16), "expectShort");
  var s20 = k2(A => o20(A, 8), "expectByte");
  var o20 = k2((A, B) => {
    let Q = y41(A);
    if (Q !== undefined && Je9(Q, B) !== Q) {
      throw new TypeError(`Expected ${B}-bit integer, got ${A}`);
    }
    return Q;
  }, "expectSizedInt");
  var Je9 = k2((A, B) => {
    switch (B) {
      case 32:
        return Int32Array.of(A)[0];
      case 16:
        return Int16Array.of(A)[0];
      case 8:
        return Int8Array.of(A)[0];
    }
  }, "castInt");
  var Xe9 = k2((A, B) => {
    if (A === null || A === undefined) {
      if (B) {
        throw new TypeError(`Expected a non-null value for ${B}`);
      }
      throw new TypeError("Expected a non-null value");
    }
    return A;
  }, "expectNonNull");
  var ZdA = k2(A => {
    if (A === null || A === undefined) {
      return;
    }
    if (typeof A === "object" && !Array.isArray(A)) {
      return A;
    }
    let B = Array.isArray(A) ? "array" : typeof A;
    throw new TypeError(`Expected object, got ${B}: ${A}`);
  }, "expectObject");
  var Fe9 = k2(A => {
    if (A === null || A === undefined) {
      return;
    }
    if (typeof A === "string") {
      return A;
    }
    if (["boolean", "number", "bigint"].includes(typeof A)) {
      k41.warn(K$1(`Expected string, got ${typeof A}: ${A}`));
      return String(A);
    }
    throw new TypeError(`Expected string, got ${typeof A}: ${A}`);
  }, "expectString");
  var Ve9 = k2(A => {
    if (A === null || A === undefined) {
      return;
    }
    let B = ZdA(A);
    let Q = Object.entries(B).filter(([, Z]) => Z != null).map(([Z]) => Z);
    if (Q.length === 0) {
      throw new TypeError("Unions must have exactly one non-null member. None were found.");
    }
    if (Q.length > 1) {
      throw new TypeError(`Unions must have exactly one non-null member. Keys ${Q} were not null.`);
    }
    return B;
  }, "expectUnion");
  var t20 = k2(A => {
    if (typeof A == "string") {
      return j41(Fa(A));
    }
    return j41(A);
  }, "strictParseDouble");
  var Ke9 = t20;
  var GdA = k2(A => {
    if (typeof A == "string") {
      return V$1(Fa(A));
    }
    return V$1(A);
  }, "strictParseFloat32");
  var He9 = /(-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?)|(-?Infinity)|(NaN)/g;
  var Fa = k2(A => {
    let B = A.match(He9);
    if (B === null || B[0].length !== A.length) {
      throw new TypeError("Expected real number, got implicit NaN");
    }
    return parseFloat(A);
  }, "parseNumber");
  var e20 = k2(A => {
    if (typeof A == "string") {
      return YdA(A);
    }
    return j41(A);
  }, "limitedParseDouble");
  var ze9 = e20;
  var De9 = e20;
  var Ce9 = k2(A => {
    if (typeof A == "string") {
      return YdA(A);
    }
    return V$1(A);
  }, "limitedParseFloat32");
  var YdA = k2(A => {
    switch (A) {
      case "NaN":
        return NaN;
      case "Infinity":
        return Infinity;
      case "-Infinity":
        return -Infinity;
      default:
        throw new Error(`Unable to parse float value: ${A}`);
    }
  }, "parseFloatString");
  var IdA = k2(A => {
    if (typeof A === "string") {
      return y41(Fa(A));
    }
    return y41(A);
  }, "strictParseLong");
  var Ue9 = IdA;
  var Ee9 = k2(A => {
    if (typeof A === "string") {
      return n20(Fa(A));
    }
    return n20(A);
  }, "strictParseInt32");
  var Ja = k2(A => {
    if (typeof A === "string") {
      return a20(Fa(A));
    }
    return a20(A);
  }, "strictParseShort");
  var WdA = k2(A => {
    if (typeof A === "string") {
      return s20(Fa(A));
    }
    return s20(A);
  }, "strictParseByte");
  var K$1 = k2(A => {
    return String(new TypeError(A).stack || A).split(`
`).slice(0, 5).filter(B => !B.includes("stackTraceWarning")).join(`
`);
  }, "stackTraceWarning");
  var k41 = {
    warn: console.warn
  };
  var $e9 = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"];
  var AB0 = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];
  function JdA(A) {
    let B = A.getUTCFullYear();
    let Q = A.getUTCMonth();
    let Z = A.getUTCDay();
    let G = A.getUTCDate();
    let Y = A.getUTCHours();
    let I = A.getUTCMinutes();
    let W = A.getUTCSeconds();
    let J = G < 10 ? `0${G}` : `${G}`;
    let X = Y < 10 ? `0${Y}` : `${Y}`;
    let F = I < 10 ? `0${I}` : `${I}`;
    let V = W < 10 ? `0${W}` : `${W}`;
    return `${$e9[Z]}, ${J} ${AB0[Q]} ${B} ${X}:${F}:${V} GMT`;
  }
  k2(JdA, "dateToUtcString");
  var we9 = new RegExp(/^(\d{4})-(\d{2})-(\d{2})[tT](\d{2}):(\d{2}):(\d{2})(?:\.(\d+))?[zZ]$/);
  var qe9 = k2(A => {
    if (A === null || A === undefined) {
      return;
    }
    if (typeof A !== "string") {
      throw new TypeError("RFC-3339 date-times must be expressed as strings");
    }
    let B = we9.exec(A);
    if (!B) {
      throw new TypeError("Invalid RFC-3339 date-time value");
    }
    let [Q, Z, G, Y, I, W, J, X] = B;
    let F = Ja(Xa(Z));
    let V = iN(G, "month", 1, 12);
    let K = iN(Y, "day", 1, 31);
    return S41(F, V, K, {
      hours: I,
      minutes: W,
      seconds: J,
      fractionalMilliseconds: X
    });
  }, "parseRfc3339DateTime");
  var Ne9 = new RegExp(/^(\d{4})-(\d{2})-(\d{2})[tT](\d{2}):(\d{2}):(\d{2})(?:\.(\d+))?(([-+]\d{2}\:\d{2})|[zZ])$/);
  var Le9 = k2(A => {
    if (A === null || A === undefined) {
      return;
    }
    if (typeof A !== "string") {
      throw new TypeError("RFC-3339 date-times must be expressed as strings");
    }
    let B = Ne9.exec(A);
    if (!B) {
      throw new TypeError("Invalid RFC-3339 date-time value");
    }
    let [Q, Z, G, Y, I, W, J, X, F] = B;
    let V = Ja(Xa(Z));
    let K = iN(G, "month", 1, 12);
    let H = iN(Y, "day", 1, 31);
    let z = S41(V, K, H, {
      hours: I,
      minutes: W,
      seconds: J,
      fractionalMilliseconds: X
    });
    if (F.toUpperCase() != "Z") {
      z.setTime(z.getTime() - be9(F));
    }
    return z;
  }, "parseRfc3339DateTimeWithOffset");
  var Me9 = new RegExp(/^(?:Mon|Tue|Wed|Thu|Fri|Sat|Sun), (\d{2}) (Jan|Feb|Mar|Apr|May|Jun|Jul|Aug|Sep|Oct|Nov|Dec) (\d{4}) (\d{1,2}):(\d{2}):(\d{2})(?:\.(\d+))? GMT$/);
  var Oe9 = new RegExp(/^(?:Monday|Tuesday|Wednesday|Thursday|Friday|Saturday|Sunday), (\d{2})-(Jan|Feb|Mar|Apr|May|Jun|Jul|Aug|Sep|Oct|Nov|Dec)-(\d{2}) (\d{1,2}):(\d{2}):(\d{2})(?:\.(\d+))? GMT$/);
  var Re9 = new RegExp(/^(?:Mon|Tue|Wed|Thu|Fri|Sat|Sun) (Jan|Feb|Mar|Apr|May|Jun|Jul|Aug|Sep|Oct|Nov|Dec) ( [1-9]|\d{2}) (\d{1,2}):(\d{2}):(\d{2})(?:\.(\d+))? (\d{4})$/);
  var Te9 = k2(A => {
    if (A === null || A === undefined) {
      return;
    }
    if (typeof A !== "string") {
      throw new TypeError("RFC-7231 date-times must be expressed as strings");
    }
    let B = Me9.exec(A);
    if (B) {
      let [Q, Z, G, Y, I, W, J, X] = B;
      return S41(Ja(Xa(Y)), p20(G), iN(Z, "day", 1, 31), {
        hours: I,
        minutes: W,
        seconds: J,
        fractionalMilliseconds: X
      });
    }
    B = Oe9.exec(A);
    if (B) {
      let [Q, Z, G, Y, I, W, J, X] = B;
      return ye9(S41(Se9(Y), p20(G), iN(Z, "day", 1, 31), {
        hours: I,
        minutes: W,
        seconds: J,
        fractionalMilliseconds: X
      }));
    }
    B = Re9.exec(A);
    if (B) {
      let [Q, Z, G, Y, I, W, J, X] = B;
      return S41(Ja(Xa(X)), p20(Z), iN(G.trimLeft(), "day", 1, 31), {
        hours: Y,
        minutes: I,
        seconds: W,
        fractionalMilliseconds: J
      });
    }
    throw new TypeError("Invalid RFC-7231 date-time value");
  }, "parseRfc7231DateTime");
  var Pe9 = k2(A => {
    if (A === null || A === undefined) {
      return;
    }
    let B;
    if (typeof A === "number") {
      B = A;
    } else if (typeof A === "string") {
      B = t20(A);
    } else if (typeof A === "object" && A.tag === 1) {
      B = A.value;
    } else {
      throw new TypeError("Epoch timestamps must be expressed as floating point numbers or their string representation");
    }
    if (Number.isNaN(B) || B === Infinity || B === -Infinity) {
      throw new TypeError("Epoch timestamps must be valid, non-Infinite, non-NaN numerics");
    }
    return new Date(Math.round(B * 1000));
  }, "parseEpochTimestamp");
  var S41 = k2((A, B, Q, Z) => {
    let G = B - 1;
    _e9(A, G, Q);
    return new Date(Date.UTC(A, G, Q, iN(Z.hours, "hour", 0, 23), iN(Z.minutes, "minute", 0, 59), iN(Z.seconds, "seconds", 0, 60), ve9(Z.fractionalMilliseconds)));
  }, "buildDate");
  var Se9 = k2(A => {
    let B = new Date().getUTCFullYear();
    let Q = Math.floor(B / 100) * 100 + Ja(Xa(A));
    if (Q < B) {
      return Q + 100;
    }
    return Q;
  }, "parseTwoDigitYear");
  var je9 = 1576800000000;
  var ye9 = k2(A => {
    if (A.getTime() - new Date().getTime() > je9) {
      return new Date(Date.UTC(A.getUTCFullYear() - 100, A.getUTCMonth(), A.getUTCDate(), A.getUTCHours(), A.getUTCMinutes(), A.getUTCSeconds(), A.getUTCMilliseconds()));
    }
    return A;
  }, "adjustRfc850Year");
  var p20 = k2(A => {
    let B = AB0.indexOf(A);
    if (B < 0) {
      throw new TypeError(`Invalid month: ${A}`);
    }
    return B + 1;
  }, "parseMonthByShortName");
  var ke9 = [31, 28, 31, 30, 31, 30, 31, 31, 30, 31, 30, 31];
  var _e9 = k2((A, B, Q) => {
    let Z = ke9[B];
    if (B === 1 && xe9(A)) {
      Z = 29;
    }
    if (Q > Z) {
      throw new TypeError(`Invalid day for ${AB0[B]} in ${A}: ${Q}`);
    }
  }, "validateDayOfMonth");
  var xe9 = k2(A => {
    return A % 4 === 0 && (A % 100 !== 0 || A % 400 === 0);
  }, "isLeapYear");
  var iN = k2((A, B, Q, Z) => {
    let G = WdA(Xa(A));
    if (G < Q || G > Z) {
      throw new TypeError(`${B} must be between ${Q} and ${Z}, inclusive`);
    }
    return G;
  }, "parseDateValue");
  var ve9 = k2(A => {
    if (A === null || A === undefined) {
      return 0;
    }
    return GdA("0." + A) * 1000;
  }, "parseMilliseconds");
  var be9 = k2(A => {
    let B = A[0];
    let Q = 1;
    if (B == "+") {
      Q = 1;
    } else if (B == "-") {
      Q = -1;
    } else {
      throw new TypeError(`Offset direction, ${B}, must be "+" or "-"`);
    }
    let Z = Number(A.substring(1, 3));
    let G = Number(A.substring(4, 6));
    return Q * (Z * 60 + G) * 60 * 1000;
  }, "parseOffsetToMilliseconds");
  var Xa = k2(A => {
    let B = 0;
    while (B < A.length - 1 && A.charAt(B) === "0") {
      B++;
    }
    if (B === 0) {
      return A;
    }
    return A.slice(B);
  }, "stripLeadingZeroes");
  var fe9 = class A extends Error {
    static {
      k2(this, "ServiceException");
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
  var XdA = k2((A, B = {}) => {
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
  var FdA = k2(({
    output: A,
    parsedBody: B,
    exceptionCtor: Q,
    errorCode: Z
  }) => {
    let G = ge9(A);
    let Y = G.httpStatusCode ? G.httpStatusCode + "" : undefined;
    let I = new Q({
      name: B?.code || B?.Code || Z || Y || "UnknownError",
      $fault: "client",
      $metadata: G
    });
    throw XdA(I, B);
  }, "throwDefaultError");
  var he9 = k2(A => {
    return ({
      output: B,
      parsedBody: Q,
      errorCode: Z
    }) => {
      FdA({
        output: B,
        parsedBody: Q,
        exceptionCtor: A,
        errorCode: Z
      });
    };
  }, "withBaseException");
  var ge9 = k2(A => ({
    httpStatusCode: A.statusCode,
    requestId: A.headers["x-amzn-requestid"] ?? A.headers["x-amzn-request-id"] ?? A.headers["x-amz-request-id"],
    extendedRequestId: A.headers["x-amz-id-2"],
    cfId: A.headers["x-amz-cf-id"]
  }), "deserializeMetadata");
  var ue9 = k2(A => {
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
  var emA = false;
  var me9 = k2(A => {
    if (A && !emA && parseInt(A.substring(1, A.indexOf("."))) < 16) {
      emA = true;
    }
  }, "emitWarningIfUnsupportedVersion");
  var de9 = k2(A => {
    let B = [];
    for (let Q in i20.AlgorithmId) {
      let Z = i20.AlgorithmId[Q];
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
  var ce9 = k2(A => {
    let B = {};
    A.checksumAlgorithms().forEach(Q => {
      B[Q.algorithmId()] = Q.checksumConstructor();
    });
    return B;
  }, "resolveChecksumRuntimeConfig");
  var le9 = k2(A => {
    return {
      setRetryStrategy(B) {
        A.retryStrategy = B;
      },
      retryStrategy() {
        return A.retryStrategy;
      }
    };
  }, "getRetryConfiguration");
  var pe9 = k2(A => {
    let B = {};
    B.retryStrategy = A.retryStrategy();
    return B;
  }, "resolveRetryRuntimeConfig");
  var VdA = k2(A => {
    return Object.assign(de9(A), le9(A));
  }, "getDefaultExtensionConfiguration");
  var ie9 = VdA;
  var ne9 = k2(A => {
    return Object.assign(ce9(A), pe9(A));
  }, "resolveDefaultRuntimeConfig");
  var ae9 = k2(A => Array.isArray(A) ? A : [A], "getArrayIfSingleItem");
  var KdA = k2(A => {
    for (let Q in A) {
      if (A.hasOwnProperty(Q) && A[Q]["#text"] !== undefined) {
        A[Q] = A[Q]["#text"];
      } else if (typeof A[Q] === "object" && A[Q] !== null) {
        A[Q] = KdA(A[Q]);
      }
    }
    return A;
  }, "getValueFromTextNode");
  var se9 = k2(A => {
    return A != null;
  }, "isSerializableHeaderValue");
  var ih = k2(function A(B) {
    return Object.assign(new String(B), {
      deserializeJSON() {
        return JSON.parse(String(B));
      },
      toString() {
        return String(B);
      },
      toJSON() {
        return String(B);
      }
    });
  }, "LazyJsonString");
  ih.from = A => {
    if (A && typeof A === "object" && (A instanceof ih || "deserializeJSON" in A)) {
      return A;
    } else if (typeof A === "string" || Object.getPrototypeOf(A) === String.prototype) {
      return ih(String(A));
    }
    return ih(JSON.stringify(A));
  };
  ih.fromObject = ih.from;
  var re9 = class {
    static {
      k2(this, "NoOpLogger");
    }
    trace() {}
    debug() {}
    info() {}
    warn() {}
    error() {}
  };
  function BB0(A, B, Q) {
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
        return ee9(Z, G, Y);
      } else {
        Y = B;
      }
    }
    for (let I of Object.keys(Y)) {
      if (!Array.isArray(Y[I])) {
        Z[I] = Y[I];
        continue;
      }
      HdA(Z, null, Y, I);
    }
    return Z;
  }
  k2(BB0, "map");
  var oe9 = k2(A => {
    let B = {};
    for (let [Q, Z] of Object.entries(A || {})) {
      B[Q] = [, Z];
    }
    return B;
  }, "convertMap");
  var te9 = k2((A, B) => {
    let Q = {};
    for (let Z in B) {
      HdA(Q, A, B, Z);
    }
    return Q;
  }, "take");
  var ee9 = k2((A, B, Q) => {
    return BB0(A, Object.entries(Q).reduce((Z, [G, Y]) => {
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
  var HdA = k2((A, B, Q, Z) => {
    if (B !== null) {
      let I = Q[Z];
      if (typeof I === "function") {
        I = [, I];
      }
      let [W = A14, J = B14, X = Z] = I;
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
  var A14 = k2(A => A != null, "nonNullish");
  var B14 = k2(A => A, "pass");
  function zdA(A) {
    if (A.includes(",") || A.includes("\"")) {
      A = `"${A.replace(/"/g, "\\\"")}"`;
    }
    return A;
  }
  k2(zdA, "quoteHeader");
  var Q14 = k2(A => {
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
  var Z14 = k2(A => A.toISOString().replace(".000Z", "Z"), "serializeDateTime");
  var r20 = k2(A => {
    if (A == null) {
      return {};
    }
    if (Array.isArray(A)) {
      return A.filter(B => B != null).map(r20);
    }
    if (typeof A === "object") {
      let B = {};
      for (let Q of Object.keys(A)) {
        if (A[Q] == null) {
          continue;
        }
        B[Q] = r20(A[Q]);
      }
      return B;
    }
    return A;
  }, "_json");
  function DdA(A, B, Q) {
    if (Q <= 0 || !Number.isInteger(Q)) {
      throw new Error("Invalid number of delimiters (" + Q + ") for splitEvery.");
    }
    let Z = A.split(B);
    if (Q === 1) {
      return Z;
    }
    let G = [];
    let Y = "";
    for (let I = 0; I < Z.length; I++) {
      if (Y === "") {
        Y = Z[I];
      } else {
        Y += B + Z[I];
      }
      if ((I + 1) % Q === 0) {
        G.push(Y);
        Y = "";
      }
    }
    if (Y !== "") {
      G.push(Y);
    }
    return G;
  }
  k2(DdA, "splitEvery");
  var G14 = k2(A => {
    let B = A.length;
    let Q = [];
    let Z = false;
    let G = undefined;
    let Y = 0;
    for (let I = 0; I < B; ++I) {
      let W = A[I];
      switch (W) {
        case "\"":
          if (G !== "\\") {
            Z = !Z;
          }
          break;
        case ",":
          if (!Z) {
            Q.push(A.slice(Y, I));
            Y = I + 1;
          }
          break;
        default:
      }
      G = W;
    }
    Q.push(A.slice(Y));
    return Q.map(I => {
      I = I.trim();
      let W = I.length;
      if (W < 2) {
        return I;
      }
      if (I[0] === "\"" && I[W - 1] === "\"") {
        I = I.slice(1, W - 1);
      }
      return I.replace(/\\"/g, "\"");
    });
  }, "splitHeader");
}