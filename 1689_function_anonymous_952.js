(VC8, zvA) => {
  var {
    defineProperty: QE1,
    getOwnPropertyDescriptor: Pd9,
    getOwnPropertyNames: Sd9
  } = Object;
  var jd9 = Object.prototype.hasOwnProperty;
  var S2 = (A, B) => QE1(A, "name", {
    value: B,
    configurable: true
  });
  var yd9 = (A, B) => {
    for (var Q in B) {
      QE1(A, Q, {
        get: B[Q],
        enumerable: true
      });
    }
  };
  var kd9 = (A, B, Q, Z) => {
    if (B && typeof B === "object" || typeof B === "function") {
      for (let G of Sd9(B)) {
        if (!jd9.call(A, G) && G !== Q) {
          QE1(A, G, {
            get: () => B[G],
            enumerable: !(Z = Pd9(B, G)) || Z.enumerable
          });
        }
      }
    }
    return A;
  };
  var _d9 = A => kd9(QE1({}, "__esModule", {
    value: true
  }), A);
  var txA = {};
  yd9(txA, {
    Client: () => xd9,
    Command: () => AvA,
    LazyJsonString: () => dh,
    NoOpLogger: () => jc9,
    SENSITIVE_STRING: () => bd9,
    ServiceException: () => Uc9,
    _json: () => kA0,
    collectBody: () => RA0.collectBody,
    convertMap: () => yc9,
    createAggregatedClient: () => fd9,
    dateToUtcString: () => IvA,
    decorateServiceException: () => WvA,
    emitWarningIfUnsupportedVersion: () => qc9,
    expectBoolean: () => gd9,
    expectByte: () => yA0,
    expectFloat32: () => AE1,
    expectInt: () => md9,
    expectInt32: () => SA0,
    expectLong: () => W41,
    expectNonNull: () => cd9,
    expectNumber: () => I41,
    expectObject: () => BvA,
    expectShort: () => jA0,
    expectString: () => ld9,
    expectUnion: () => pd9,
    extendedEncodeURIComponent: () => RA0.extendedEncodeURIComponent,
    getArrayIfSingleItem: () => Pc9,
    getDefaultClientConfiguration: () => Rc9,
    getDefaultExtensionConfiguration: () => XvA,
    getValueFromTextNode: () => FvA,
    handleFloat: () => ad9,
    isSerializableHeaderValue: () => Sc9,
    limitedParseDouble: () => vA0,
    limitedParseFloat: () => sd9,
    limitedParseFloat32: () => rd9,
    loadConfigsForDefaultMode: () => wc9,
    logger: () => J41,
    map: () => fA0,
    parseBoolean: () => hd9,
    parseEpochTimestamp: () => Jc9,
    parseRfc3339DateTime: () => Bc9,
    parseRfc3339DateTimeWithOffset: () => Zc9,
    parseRfc7231DateTime: () => Wc9,
    quoteHeader: () => KvA,
    resolveDefaultRuntimeConfig: () => Tc9,
    resolvedPath: () => RA0.resolvedPath,
    serializeDateTime: () => fc9,
    serializeFloat: () => bc9,
    splitEvery: () => HvA,
    splitHeader: () => hc9,
    strictParseByte: () => YvA,
    strictParseDouble: () => xA0,
    strictParseFloat: () => id9,
    strictParseFloat32: () => QvA,
    strictParseInt: () => od9,
    strictParseInt32: () => td9,
    strictParseLong: () => GvA,
    strictParseShort: () => mn,
    take: () => kc9,
    throwDefaultError: () => JvA,
    withBaseException: () => Ec9
  });
  zvA.exports = _d9(txA);
  var exA = _$();
  var xd9 = class {
    constructor(A) {
      this.config = A;
      this.middlewareStack = exA.constructStack();
    }
    static {
      S2(this, "Client");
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
  var RA0 = j6();
  var PA0 = OA0();
  var AvA = class {
    constructor() {
      this.middlewareStack = exA.constructStack();
    }
    static {
      S2(this, "Command");
    }
    static classBuilder() {
      return new vd9();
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
        [PA0.SMITHY_CONTEXT_KEY]: {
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
  var vd9 = class {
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
      S2(this, "ClassBuilder");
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
      return B = class extends AvA {
        constructor(...[Q]) {
          super();
          this.serialize = A._serializer;
          this.deserialize = A._deserializer;
          this.input = Q ?? {};
          A._init(this);
        }
        static {
          S2(this, "CommandRef");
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
  var bd9 = "***SensitiveInformation***";
  var fd9 = S2((A, B) => {
    for (let Q of Object.keys(A)) {
      let Z = A[Q];
      let G = S2(async function (I, W, J) {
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
  var hd9 = S2(A => {
    switch (A) {
      case "true":
        return true;
      case "false":
        return false;
      default:
        throw new Error(`Unable to parse boolean value "${A}"`);
    }
  }, "parseBoolean");
  var gd9 = S2(A => {
    if (A === null || A === undefined) {
      return;
    }
    if (typeof A === "number") {
      if (A === 0 || A === 1) {
        J41.warn(BE1(`Expected boolean, got ${typeof A}: ${A}`));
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
        J41.warn(BE1(`Expected boolean, got ${typeof A}: ${A}`));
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
  var I41 = S2(A => {
    if (A === null || A === undefined) {
      return;
    }
    if (typeof A === "string") {
      let B = parseFloat(A);
      if (!Number.isNaN(B)) {
        if (String(B) !== String(A)) {
          J41.warn(BE1(`Expected number but observed string: ${A}`));
        }
        return B;
      }
    }
    if (typeof A === "number") {
      return A;
    }
    throw new TypeError(`Expected number, got ${typeof A}: ${A}`);
  }, "expectNumber");
  var ud9 = Math.ceil(3.4028234663852886e+38);
  var AE1 = S2(A => {
    let B = I41(A);
    if (B !== undefined && !Number.isNaN(B) && B !== Infinity && B !== -Infinity) {
      if (Math.abs(B) > ud9) {
        throw new TypeError(`Expected 32-bit float, got ${A}`);
      }
    }
    return B;
  }, "expectFloat32");
  var W41 = S2(A => {
    if (A === null || A === undefined) {
      return;
    }
    if (Number.isInteger(A) && !Number.isNaN(A)) {
      return A;
    }
    throw new TypeError(`Expected integer, got ${typeof A}: ${A}`);
  }, "expectLong");
  var md9 = W41;
  var SA0 = S2(A => _A0(A, 32), "expectInt32");
  var jA0 = S2(A => _A0(A, 16), "expectShort");
  var yA0 = S2(A => _A0(A, 8), "expectByte");
  var _A0 = S2((A, B) => {
    let Q = W41(A);
    if (Q !== undefined && dd9(Q, B) !== Q) {
      throw new TypeError(`Expected ${B}-bit integer, got ${A}`);
    }
    return Q;
  }, "expectSizedInt");
  var dd9 = S2((A, B) => {
    switch (B) {
      case 32:
        return Int32Array.of(A)[0];
      case 16:
        return Int16Array.of(A)[0];
      case 8:
        return Int8Array.of(A)[0];
    }
  }, "castInt");
  var cd9 = S2((A, B) => {
    if (A === null || A === undefined) {
      if (B) {
        throw new TypeError(`Expected a non-null value for ${B}`);
      }
      throw new TypeError("Expected a non-null value");
    }
    return A;
  }, "expectNonNull");
  var BvA = S2(A => {
    if (A === null || A === undefined) {
      return;
    }
    if (typeof A === "object" && !Array.isArray(A)) {
      return A;
    }
    let B = Array.isArray(A) ? "array" : typeof A;
    throw new TypeError(`Expected object, got ${B}: ${A}`);
  }, "expectObject");
  var ld9 = S2(A => {
    if (A === null || A === undefined) {
      return;
    }
    if (typeof A === "string") {
      return A;
    }
    if (["boolean", "number", "bigint"].includes(typeof A)) {
      J41.warn(BE1(`Expected string, got ${typeof A}: ${A}`));
      return String(A);
    }
    throw new TypeError(`Expected string, got ${typeof A}: ${A}`);
  }, "expectString");
  var pd9 = S2(A => {
    if (A === null || A === undefined) {
      return;
    }
    let B = BvA(A);
    let Q = Object.entries(B).filter(([, Z]) => Z != null).map(([Z]) => Z);
    if (Q.length === 0) {
      throw new TypeError("Unions must have exactly one non-null member. None were found.");
    }
    if (Q.length > 1) {
      throw new TypeError(`Unions must have exactly one non-null member. Keys ${Q} were not null.`);
    }
    return B;
  }, "expectUnion");
  var xA0 = S2(A => {
    if (typeof A == "string") {
      return I41(cn(A));
    }
    return I41(A);
  }, "strictParseDouble");
  var id9 = xA0;
  var QvA = S2(A => {
    if (typeof A == "string") {
      return AE1(cn(A));
    }
    return AE1(A);
  }, "strictParseFloat32");
  var nd9 = /(-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?)|(-?Infinity)|(NaN)/g;
  var cn = S2(A => {
    let B = A.match(nd9);
    if (B === null || B[0].length !== A.length) {
      throw new TypeError("Expected real number, got implicit NaN");
    }
    return parseFloat(A);
  }, "parseNumber");
  var vA0 = S2(A => {
    if (typeof A == "string") {
      return ZvA(A);
    }
    return I41(A);
  }, "limitedParseDouble");
  var ad9 = vA0;
  var sd9 = vA0;
  var rd9 = S2(A => {
    if (typeof A == "string") {
      return ZvA(A);
    }
    return AE1(A);
  }, "limitedParseFloat32");
  var ZvA = S2(A => {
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
  var GvA = S2(A => {
    if (typeof A === "string") {
      return W41(cn(A));
    }
    return W41(A);
  }, "strictParseLong");
  var od9 = GvA;
  var td9 = S2(A => {
    if (typeof A === "string") {
      return SA0(cn(A));
    }
    return SA0(A);
  }, "strictParseInt32");
  var mn = S2(A => {
    if (typeof A === "string") {
      return jA0(cn(A));
    }
    return jA0(A);
  }, "strictParseShort");
  var YvA = S2(A => {
    if (typeof A === "string") {
      return yA0(cn(A));
    }
    return yA0(A);
  }, "strictParseByte");
  var BE1 = S2(A => {
    return String(new TypeError(A).stack || A).split(`
`).slice(0, 5).filter(B => !B.includes("stackTraceWarning")).join(`
`);
  }, "stackTraceWarning");
  var J41 = {
    warn: console.warn
  };
  var ed9 = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"];
  var bA0 = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];
  function IvA(A) {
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
    return `${ed9[Z]}, ${J} ${bA0[Q]} ${B} ${X}:${F}:${V} GMT`;
  }
  S2(IvA, "dateToUtcString");
  var Ac9 = new RegExp(/^(\d{4})-(\d{2})-(\d{2})[tT](\d{2}):(\d{2}):(\d{2})(?:\.(\d+))?[zZ]$/);
  var Bc9 = S2(A => {
    if (A === null || A === undefined) {
      return;
    }
    if (typeof A !== "string") {
      throw new TypeError("RFC-3339 date-times must be expressed as strings");
    }
    let B = Ac9.exec(A);
    if (!B) {
      throw new TypeError("Invalid RFC-3339 date-time value");
    }
    let [Q, Z, G, Y, I, W, J, X] = B;
    let F = mn(dn(Z));
    let V = mN(G, "month", 1, 12);
    let K = mN(Y, "day", 1, 31);
    return Y41(F, V, K, {
      hours: I,
      minutes: W,
      seconds: J,
      fractionalMilliseconds: X
    });
  }, "parseRfc3339DateTime");
  var Qc9 = new RegExp(/^(\d{4})-(\d{2})-(\d{2})[tT](\d{2}):(\d{2}):(\d{2})(?:\.(\d+))?(([-+]\d{2}\:\d{2})|[zZ])$/);
  var Zc9 = S2(A => {
    if (A === null || A === undefined) {
      return;
    }
    if (typeof A !== "string") {
      throw new TypeError("RFC-3339 date-times must be expressed as strings");
    }
    let B = Qc9.exec(A);
    if (!B) {
      throw new TypeError("Invalid RFC-3339 date-time value");
    }
    let [Q, Z, G, Y, I, W, J, X, F] = B;
    let V = mn(dn(Z));
    let K = mN(G, "month", 1, 12);
    let H = mN(Y, "day", 1, 31);
    let z = Y41(V, K, H, {
      hours: I,
      minutes: W,
      seconds: J,
      fractionalMilliseconds: X
    });
    if (F.toUpperCase() != "Z") {
      z.setTime(z.getTime() - Cc9(F));
    }
    return z;
  }, "parseRfc3339DateTimeWithOffset");
  var Gc9 = new RegExp(/^(?:Mon|Tue|Wed|Thu|Fri|Sat|Sun), (\d{2}) (Jan|Feb|Mar|Apr|May|Jun|Jul|Aug|Sep|Oct|Nov|Dec) (\d{4}) (\d{1,2}):(\d{2}):(\d{2})(?:\.(\d+))? GMT$/);
  var Yc9 = new RegExp(/^(?:Monday|Tuesday|Wednesday|Thursday|Friday|Saturday|Sunday), (\d{2})-(Jan|Feb|Mar|Apr|May|Jun|Jul|Aug|Sep|Oct|Nov|Dec)-(\d{2}) (\d{1,2}):(\d{2}):(\d{2})(?:\.(\d+))? GMT$/);
  var Ic9 = new RegExp(/^(?:Mon|Tue|Wed|Thu|Fri|Sat|Sun) (Jan|Feb|Mar|Apr|May|Jun|Jul|Aug|Sep|Oct|Nov|Dec) ( [1-9]|\d{2}) (\d{1,2}):(\d{2}):(\d{2})(?:\.(\d+))? (\d{4})$/);
  var Wc9 = S2(A => {
    if (A === null || A === undefined) {
      return;
    }
    if (typeof A !== "string") {
      throw new TypeError("RFC-7231 date-times must be expressed as strings");
    }
    let B = Gc9.exec(A);
    if (B) {
      let [Q, Z, G, Y, I, W, J, X] = B;
      return Y41(mn(dn(Y)), TA0(G), mN(Z, "day", 1, 31), {
        hours: I,
        minutes: W,
        seconds: J,
        fractionalMilliseconds: X
      });
    }
    B = Yc9.exec(A);
    if (B) {
      let [Q, Z, G, Y, I, W, J, X] = B;
      return Vc9(Y41(Xc9(Y), TA0(G), mN(Z, "day", 1, 31), {
        hours: I,
        minutes: W,
        seconds: J,
        fractionalMilliseconds: X
      }));
    }
    B = Ic9.exec(A);
    if (B) {
      let [Q, Z, G, Y, I, W, J, X] = B;
      return Y41(mn(dn(X)), TA0(Z), mN(G.trimLeft(), "day", 1, 31), {
        hours: Y,
        minutes: I,
        seconds: W,
        fractionalMilliseconds: J
      });
    }
    throw new TypeError("Invalid RFC-7231 date-time value");
  }, "parseRfc7231DateTime");
  var Jc9 = S2(A => {
    if (A === null || A === undefined) {
      return;
    }
    let B;
    if (typeof A === "number") {
      B = A;
    } else if (typeof A === "string") {
      B = xA0(A);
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
  var Y41 = S2((A, B, Q, Z) => {
    let G = B - 1;
    Hc9(A, G, Q);
    return new Date(Date.UTC(A, G, Q, mN(Z.hours, "hour", 0, 23), mN(Z.minutes, "minute", 0, 59), mN(Z.seconds, "seconds", 0, 60), Dc9(Z.fractionalMilliseconds)));
  }, "buildDate");
  var Xc9 = S2(A => {
    let B = new Date().getUTCFullYear();
    let Q = Math.floor(B / 100) * 100 + mn(dn(A));
    if (Q < B) {
      return Q + 100;
    }
    return Q;
  }, "parseTwoDigitYear");
  var Fc9 = 1576800000000;
  var Vc9 = S2(A => {
    if (A.getTime() - new Date().getTime() > Fc9) {
      return new Date(Date.UTC(A.getUTCFullYear() - 100, A.getUTCMonth(), A.getUTCDate(), A.getUTCHours(), A.getUTCMinutes(), A.getUTCSeconds(), A.getUTCMilliseconds()));
    }
    return A;
  }, "adjustRfc850Year");
  var TA0 = S2(A => {
    let B = bA0.indexOf(A);
    if (B < 0) {
      throw new TypeError(`Invalid month: ${A}`);
    }
    return B + 1;
  }, "parseMonthByShortName");
  var Kc9 = [31, 28, 31, 30, 31, 30, 31, 31, 30, 31, 30, 31];
  var Hc9 = S2((A, B, Q) => {
    let Z = Kc9[B];
    if (B === 1 && zc9(A)) {
      Z = 29;
    }
    if (Q > Z) {
      throw new TypeError(`Invalid day for ${bA0[B]} in ${A}: ${Q}`);
    }
  }, "validateDayOfMonth");
  var zc9 = S2(A => {
    return A % 4 === 0 && (A % 100 !== 0 || A % 400 === 0);
  }, "isLeapYear");
  var mN = S2((A, B, Q, Z) => {
    let G = YvA(dn(A));
    if (G < Q || G > Z) {
      throw new TypeError(`${B} must be between ${Q} and ${Z}, inclusive`);
    }
    return G;
  }, "parseDateValue");
  var Dc9 = S2(A => {
    if (A === null || A === undefined) {
      return 0;
    }
    return QvA("0." + A) * 1000;
  }, "parseMilliseconds");
  var Cc9 = S2(A => {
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
  var dn = S2(A => {
    let B = 0;
    while (B < A.length - 1 && A.charAt(B) === "0") {
      B++;
    }
    if (B === 0) {
      return A;
    }
    return A.slice(B);
  }, "stripLeadingZeroes");
  var Uc9 = class A extends Error {
    static {
      S2(this, "ServiceException");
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
  var WvA = S2((A, B = {}) => {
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
  var JvA = S2(({
    output: A,
    parsedBody: B,
    exceptionCtor: Q,
    errorCode: Z
  }) => {
    let G = $c9(A);
    let Y = G.httpStatusCode ? G.httpStatusCode + "" : undefined;
    let I = new Q({
      name: B?.code || B?.Code || Z || Y || "UnknownError",
      $fault: "client",
      $metadata: G
    });
    throw WvA(I, B);
  }, "throwDefaultError");
  var Ec9 = S2(A => {
    return ({
      output: B,
      parsedBody: Q,
      errorCode: Z
    }) => {
      JvA({
        output: B,
        parsedBody: Q,
        exceptionCtor: A,
        errorCode: Z
      });
    };
  }, "withBaseException");
  var $c9 = S2(A => ({
    httpStatusCode: A.statusCode,
    requestId: A.headers["x-amzn-requestid"] ?? A.headers["x-amzn-request-id"] ?? A.headers["x-amz-request-id"],
    extendedRequestId: A.headers["x-amz-id-2"],
    cfId: A.headers["x-amz-cf-id"]
  }), "deserializeMetadata");
  var wc9 = S2(A => {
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
  var oxA = false;
  var qc9 = S2(A => {
    if (A && !oxA && parseInt(A.substring(1, A.indexOf("."))) < 16) {
      oxA = true;
    }
  }, "emitWarningIfUnsupportedVersion");
  var Nc9 = S2(A => {
    let B = [];
    for (let Q in PA0.AlgorithmId) {
      let Z = PA0.AlgorithmId[Q];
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
  var Lc9 = S2(A => {
    let B = {};
    A.checksumAlgorithms().forEach(Q => {
      B[Q.algorithmId()] = Q.checksumConstructor();
    });
    return B;
  }, "resolveChecksumRuntimeConfig");
  var Mc9 = S2(A => {
    return {
      setRetryStrategy(B) {
        A.retryStrategy = B;
      },
      retryStrategy() {
        return A.retryStrategy;
      }
    };
  }, "getRetryConfiguration");
  var Oc9 = S2(A => {
    let B = {};
    B.retryStrategy = A.retryStrategy();
    return B;
  }, "resolveRetryRuntimeConfig");
  var XvA = S2(A => {
    return Object.assign(Nc9(A), Mc9(A));
  }, "getDefaultExtensionConfiguration");
  var Rc9 = XvA;
  var Tc9 = S2(A => {
    return Object.assign(Lc9(A), Oc9(A));
  }, "resolveDefaultRuntimeConfig");
  var Pc9 = S2(A => Array.isArray(A) ? A : [A], "getArrayIfSingleItem");
  var FvA = S2(A => {
    for (let Q in A) {
      if (A.hasOwnProperty(Q) && A[Q]["#text"] !== undefined) {
        A[Q] = A[Q]["#text"];
      } else if (typeof A[Q] === "object" && A[Q] !== null) {
        A[Q] = FvA(A[Q]);
      }
    }
    return A;
  }, "getValueFromTextNode");
  var Sc9 = S2(A => {
    return A != null;
  }, "isSerializableHeaderValue");
  var dh = S2(function A(B) {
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
  dh.from = A => {
    if (A && typeof A === "object" && (A instanceof dh || "deserializeJSON" in A)) {
      return A;
    } else if (typeof A === "string" || Object.getPrototypeOf(A) === String.prototype) {
      return dh(String(A));
    }
    return dh(JSON.stringify(A));
  };
  dh.fromObject = dh.from;
  var jc9 = class {
    static {
      S2(this, "NoOpLogger");
    }
    trace() {}
    debug() {}
    info() {}
    warn() {}
    error() {}
  };
  function fA0(A, B, Q) {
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
        return _c9(Z, G, Y);
      } else {
        Y = B;
      }
    }
    for (let I of Object.keys(Y)) {
      if (!Array.isArray(Y[I])) {
        Z[I] = Y[I];
        continue;
      }
      VvA(Z, null, Y, I);
    }
    return Z;
  }
  S2(fA0, "map");
  var yc9 = S2(A => {
    let B = {};
    for (let [Q, Z] of Object.entries(A || {})) {
      B[Q] = [, Z];
    }
    return B;
  }, "convertMap");
  var kc9 = S2((A, B) => {
    let Q = {};
    for (let Z in B) {
      VvA(Q, A, B, Z);
    }
    return Q;
  }, "take");
  var _c9 = S2((A, B, Q) => {
    return fA0(A, Object.entries(Q).reduce((Z, [G, Y]) => {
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
  var VvA = S2((A, B, Q, Z) => {
    if (B !== null) {
      let I = Q[Z];
      if (typeof I === "function") {
        I = [, I];
      }
      let [W = xc9, J = vc9, X = Z] = I;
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
  var xc9 = S2(A => A != null, "nonNullish");
  var vc9 = S2(A => A, "pass");
  function KvA(A) {
    if (A.includes(",") || A.includes("\"")) {
      A = `"${A.replace(/"/g, "\\\"")}"`;
    }
    return A;
  }
  S2(KvA, "quoteHeader");
  var bc9 = S2(A => {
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
  var fc9 = S2(A => A.toISOString().replace(".000Z", "Z"), "serializeDateTime");
  var kA0 = S2(A => {
    if (A == null) {
      return {};
    }
    if (Array.isArray(A)) {
      return A.filter(B => B != null).map(kA0);
    }
    if (typeof A === "object") {
      let B = {};
      for (let Q of Object.keys(A)) {
        if (A[Q] == null) {
          continue;
        }
        B[Q] = kA0(A[Q]);
      }
      return B;
    }
    return A;
  }, "_json");
  function HvA(A, B, Q) {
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
  S2(HvA, "splitEvery");
  var hc9 = S2(A => {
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