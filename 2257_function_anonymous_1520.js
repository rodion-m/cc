(kp8, Xm2) => {
  var {
    defineProperty: JS1,
    getOwnPropertyDescriptor: JW6,
    getOwnPropertyNames: XW6
  } = Object;
  var FW6 = Object.prototype.hasOwnProperty;
  var x2 = (A, B) => JS1(A, "name", {
    value: B,
    configurable: true
  });
  var VW6 = (A, B) => {
    for (var Q in B) {
      JS1(A, Q, {
        get: B[Q],
        enumerable: true
      });
    }
  };
  var KW6 = (A, B, Q, Z) => {
    if (B && typeof B === "object" || typeof B === "function") {
      for (let G of XW6(B)) {
        if (!FW6.call(A, G) && G !== Q) {
          JS1(A, G, {
            get: () => B[G],
            enumerable: !(Z = JW6(B, G)) || Z.enumerable
          });
        }
      }
    }
    return A;
  };
  var HW6 = A => KW6(JS1({}, "__esModule", {
    value: true
  }), A);
  var nu2 = {};
  VW6(nu2, {
    Client: () => zW6,
    Command: () => su2,
    LazyJsonString: () => xu,
    NoOpLogger: () => FJ6,
    SENSITIVE_STRING: () => CW6,
    ServiceException: () => oW6,
    _json: () => pX0,
    collectBody: () => gX0.collectBody,
    convertMap: () => VJ6,
    createAggregatedClient: () => UW6,
    dateToUtcString: () => Bm2,
    decorateServiceException: () => Qm2,
    emitWarningIfUnsupportedVersion: () => BJ6,
    expectBoolean: () => $W6,
    expectByte: () => lX0,
    expectFloat32: () => IS1,
    expectInt: () => qW6,
    expectInt32: () => dX0,
    expectLong: () => F31,
    expectNonNull: () => LW6,
    expectNumber: () => X31,
    expectObject: () => ru2,
    expectShort: () => cX0,
    expectString: () => MW6,
    expectUnion: () => OW6,
    extendedEncodeURIComponent: () => gX0.extendedEncodeURIComponent,
    getArrayIfSingleItem: () => JJ6,
    getDefaultClientConfiguration: () => IJ6,
    getDefaultExtensionConfiguration: () => Gm2,
    getValueFromTextNode: () => Ym2,
    handleFloat: () => PW6,
    isSerializableHeaderValue: () => XJ6,
    limitedParseDouble: () => aX0,
    limitedParseFloat: () => SW6,
    limitedParseFloat32: () => jW6,
    loadConfigsForDefaultMode: () => AJ6,
    logger: () => V31,
    map: () => rX0,
    parseBoolean: () => EW6,
    parseEpochTimestamp: () => dW6,
    parseRfc3339DateTime: () => vW6,
    parseRfc3339DateTimeWithOffset: () => fW6,
    parseRfc7231DateTime: () => mW6,
    quoteHeader: () => Wm2,
    resolveDefaultRuntimeConfig: () => WJ6,
    resolvedPath: () => gX0.resolvedPath,
    serializeDateTime: () => UJ6,
    serializeFloat: () => CJ6,
    splitEvery: () => Jm2,
    splitHeader: () => EJ6,
    strictParseByte: () => Am2,
    strictParseDouble: () => nX0,
    strictParseFloat: () => RW6,
    strictParseFloat32: () => ou2,
    strictParseInt: () => yW6,
    strictParseInt32: () => kW6,
    strictParseLong: () => eu2,
    strictParseShort: () => Ut,
    take: () => KJ6,
    throwDefaultError: () => Zm2,
    withBaseException: () => tW6
  });
  Xm2.exports = HW6(nu2);
  var au2 = _$();
  var zW6 = class {
    constructor(A) {
      this.config = A;
      this.middlewareStack = au2.constructStack();
    }
    static {
      x2(this, "Client");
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
  var gX0 = j6();
  var mX0 = hX0();
  var su2 = class {
    constructor() {
      this.middlewareStack = au2.constructStack();
    }
    static {
      x2(this, "Command");
    }
    static classBuilder() {
      return new DW6();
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
        [mX0.SMITHY_CONTEXT_KEY]: {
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
  var DW6 = class {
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
      x2(this, "ClassBuilder");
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
      return B = class extends su2 {
        constructor(...[Q]) {
          super();
          this.serialize = A._serializer;
          this.deserialize = A._deserializer;
          this.input = Q ?? {};
          A._init(this);
        }
        static {
          x2(this, "CommandRef");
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
  var CW6 = "***SensitiveInformation***";
  var UW6 = x2((A, B) => {
    for (let Q of Object.keys(A)) {
      let Z = A[Q];
      let G = x2(async function (I, W, J) {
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
  var EW6 = x2(A => {
    switch (A) {
      case "true":
        return true;
      case "false":
        return false;
      default:
        throw new Error(`Unable to parse boolean value "${A}"`);
    }
  }, "parseBoolean");
  var $W6 = x2(A => {
    if (A === null || A === undefined) {
      return;
    }
    if (typeof A === "number") {
      if (A === 0 || A === 1) {
        V31.warn(WS1(`Expected boolean, got ${typeof A}: ${A}`));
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
        V31.warn(WS1(`Expected boolean, got ${typeof A}: ${A}`));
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
  var X31 = x2(A => {
    if (A === null || A === undefined) {
      return;
    }
    if (typeof A === "string") {
      let B = parseFloat(A);
      if (!Number.isNaN(B)) {
        if (String(B) !== String(A)) {
          V31.warn(WS1(`Expected number but observed string: ${A}`));
        }
        return B;
      }
    }
    if (typeof A === "number") {
      return A;
    }
    throw new TypeError(`Expected number, got ${typeof A}: ${A}`);
  }, "expectNumber");
  var wW6 = Math.ceil(3.4028234663852886e+38);
  var IS1 = x2(A => {
    let B = X31(A);
    if (B !== undefined && !Number.isNaN(B) && B !== Infinity && B !== -Infinity) {
      if (Math.abs(B) > wW6) {
        throw new TypeError(`Expected 32-bit float, got ${A}`);
      }
    }
    return B;
  }, "expectFloat32");
  var F31 = x2(A => {
    if (A === null || A === undefined) {
      return;
    }
    if (Number.isInteger(A) && !Number.isNaN(A)) {
      return A;
    }
    throw new TypeError(`Expected integer, got ${typeof A}: ${A}`);
  }, "expectLong");
  var qW6 = F31;
  var dX0 = x2(A => iX0(A, 32), "expectInt32");
  var cX0 = x2(A => iX0(A, 16), "expectShort");
  var lX0 = x2(A => iX0(A, 8), "expectByte");
  var iX0 = x2((A, B) => {
    let Q = F31(A);
    if (Q !== undefined && NW6(Q, B) !== Q) {
      throw new TypeError(`Expected ${B}-bit integer, got ${A}`);
    }
    return Q;
  }, "expectSizedInt");
  var NW6 = x2((A, B) => {
    switch (B) {
      case 32:
        return Int32Array.of(A)[0];
      case 16:
        return Int16Array.of(A)[0];
      case 8:
        return Int8Array.of(A)[0];
    }
  }, "castInt");
  var LW6 = x2((A, B) => {
    if (A === null || A === undefined) {
      if (B) {
        throw new TypeError(`Expected a non-null value for ${B}`);
      }
      throw new TypeError("Expected a non-null value");
    }
    return A;
  }, "expectNonNull");
  var ru2 = x2(A => {
    if (A === null || A === undefined) {
      return;
    }
    if (typeof A === "object" && !Array.isArray(A)) {
      return A;
    }
    let B = Array.isArray(A) ? "array" : typeof A;
    throw new TypeError(`Expected object, got ${B}: ${A}`);
  }, "expectObject");
  var MW6 = x2(A => {
    if (A === null || A === undefined) {
      return;
    }
    if (typeof A === "string") {
      return A;
    }
    if (["boolean", "number", "bigint"].includes(typeof A)) {
      V31.warn(WS1(`Expected string, got ${typeof A}: ${A}`));
      return String(A);
    }
    throw new TypeError(`Expected string, got ${typeof A}: ${A}`);
  }, "expectString");
  var OW6 = x2(A => {
    if (A === null || A === undefined) {
      return;
    }
    let B = ru2(A);
    let Q = Object.entries(B).filter(([, Z]) => Z != null).map(([Z]) => Z);
    if (Q.length === 0) {
      throw new TypeError("Unions must have exactly one non-null member. None were found.");
    }
    if (Q.length > 1) {
      throw new TypeError(`Unions must have exactly one non-null member. Keys ${Q} were not null.`);
    }
    return B;
  }, "expectUnion");
  var nX0 = x2(A => {
    if (typeof A == "string") {
      return X31($t(A));
    }
    return X31(A);
  }, "strictParseDouble");
  var RW6 = nX0;
  var ou2 = x2(A => {
    if (typeof A == "string") {
      return IS1($t(A));
    }
    return IS1(A);
  }, "strictParseFloat32");
  var TW6 = /(-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?)|(-?Infinity)|(NaN)/g;
  var $t = x2(A => {
    let B = A.match(TW6);
    if (B === null || B[0].length !== A.length) {
      throw new TypeError("Expected real number, got implicit NaN");
    }
    return parseFloat(A);
  }, "parseNumber");
  var aX0 = x2(A => {
    if (typeof A == "string") {
      return tu2(A);
    }
    return X31(A);
  }, "limitedParseDouble");
  var PW6 = aX0;
  var SW6 = aX0;
  var jW6 = x2(A => {
    if (typeof A == "string") {
      return tu2(A);
    }
    return IS1(A);
  }, "limitedParseFloat32");
  var tu2 = x2(A => {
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
  var eu2 = x2(A => {
    if (typeof A === "string") {
      return F31($t(A));
    }
    return F31(A);
  }, "strictParseLong");
  var yW6 = eu2;
  var kW6 = x2(A => {
    if (typeof A === "string") {
      return dX0($t(A));
    }
    return dX0(A);
  }, "strictParseInt32");
  var Ut = x2(A => {
    if (typeof A === "string") {
      return cX0($t(A));
    }
    return cX0(A);
  }, "strictParseShort");
  var Am2 = x2(A => {
    if (typeof A === "string") {
      return lX0($t(A));
    }
    return lX0(A);
  }, "strictParseByte");
  var WS1 = x2(A => {
    return String(new TypeError(A).stack || A).split(`
`).slice(0, 5).filter(B => !B.includes("stackTraceWarning")).join(`
`);
  }, "stackTraceWarning");
  var V31 = {
    warn: console.warn
  };
  var _W6 = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"];
  var sX0 = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];
  function Bm2(A) {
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
    return `${_W6[Z]}, ${J} ${sX0[Q]} ${B} ${X}:${F}:${V} GMT`;
  }
  x2(Bm2, "dateToUtcString");
  var xW6 = new RegExp(/^(\d{4})-(\d{2})-(\d{2})[tT](\d{2}):(\d{2}):(\d{2})(?:\.(\d+))?[zZ]$/);
  var vW6 = x2(A => {
    if (A === null || A === undefined) {
      return;
    }
    if (typeof A !== "string") {
      throw new TypeError("RFC-3339 date-times must be expressed as strings");
    }
    let B = xW6.exec(A);
    if (!B) {
      throw new TypeError("Invalid RFC-3339 date-time value");
    }
    let [Q, Z, G, Y, I, W, J, X] = B;
    let F = Ut(Et(Z));
    let V = rL(G, "month", 1, 12);
    let K = rL(Y, "day", 1, 31);
    return J31(F, V, K, {
      hours: I,
      minutes: W,
      seconds: J,
      fractionalMilliseconds: X
    });
  }, "parseRfc3339DateTime");
  var bW6 = new RegExp(/^(\d{4})-(\d{2})-(\d{2})[tT](\d{2}):(\d{2}):(\d{2})(?:\.(\d+))?(([-+]\d{2}\:\d{2})|[zZ])$/);
  var fW6 = x2(A => {
    if (A === null || A === undefined) {
      return;
    }
    if (typeof A !== "string") {
      throw new TypeError("RFC-3339 date-times must be expressed as strings");
    }
    let B = bW6.exec(A);
    if (!B) {
      throw new TypeError("Invalid RFC-3339 date-time value");
    }
    let [Q, Z, G, Y, I, W, J, X, F] = B;
    let V = Ut(Et(Z));
    let K = rL(G, "month", 1, 12);
    let H = rL(Y, "day", 1, 31);
    let z = J31(V, K, H, {
      hours: I,
      minutes: W,
      seconds: J,
      fractionalMilliseconds: X
    });
    if (F.toUpperCase() != "Z") {
      z.setTime(z.getTime() - rW6(F));
    }
    return z;
  }, "parseRfc3339DateTimeWithOffset");
  var hW6 = new RegExp(/^(?:Mon|Tue|Wed|Thu|Fri|Sat|Sun), (\d{2}) (Jan|Feb|Mar|Apr|May|Jun|Jul|Aug|Sep|Oct|Nov|Dec) (\d{4}) (\d{1,2}):(\d{2}):(\d{2})(?:\.(\d+))? GMT$/);
  var gW6 = new RegExp(/^(?:Monday|Tuesday|Wednesday|Thursday|Friday|Saturday|Sunday), (\d{2})-(Jan|Feb|Mar|Apr|May|Jun|Jul|Aug|Sep|Oct|Nov|Dec)-(\d{2}) (\d{1,2}):(\d{2}):(\d{2})(?:\.(\d+))? GMT$/);
  var uW6 = new RegExp(/^(?:Mon|Tue|Wed|Thu|Fri|Sat|Sun) (Jan|Feb|Mar|Apr|May|Jun|Jul|Aug|Sep|Oct|Nov|Dec) ( [1-9]|\d{2}) (\d{1,2}):(\d{2}):(\d{2})(?:\.(\d+))? (\d{4})$/);
  var mW6 = x2(A => {
    if (A === null || A === undefined) {
      return;
    }
    if (typeof A !== "string") {
      throw new TypeError("RFC-7231 date-times must be expressed as strings");
    }
    let B = hW6.exec(A);
    if (B) {
      let [Q, Z, G, Y, I, W, J, X] = B;
      return J31(Ut(Et(Y)), uX0(G), rL(Z, "day", 1, 31), {
        hours: I,
        minutes: W,
        seconds: J,
        fractionalMilliseconds: X
      });
    }
    B = gW6.exec(A);
    if (B) {
      let [Q, Z, G, Y, I, W, J, X] = B;
      return pW6(J31(cW6(Y), uX0(G), rL(Z, "day", 1, 31), {
        hours: I,
        minutes: W,
        seconds: J,
        fractionalMilliseconds: X
      }));
    }
    B = uW6.exec(A);
    if (B) {
      let [Q, Z, G, Y, I, W, J, X] = B;
      return J31(Ut(Et(X)), uX0(Z), rL(G.trimLeft(), "day", 1, 31), {
        hours: Y,
        minutes: I,
        seconds: W,
        fractionalMilliseconds: J
      });
    }
    throw new TypeError("Invalid RFC-7231 date-time value");
  }, "parseRfc7231DateTime");
  var dW6 = x2(A => {
    if (A === null || A === undefined) {
      return;
    }
    let B;
    if (typeof A === "number") {
      B = A;
    } else if (typeof A === "string") {
      B = nX0(A);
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
  var J31 = x2((A, B, Q, Z) => {
    let G = B - 1;
    nW6(A, G, Q);
    return new Date(Date.UTC(A, G, Q, rL(Z.hours, "hour", 0, 23), rL(Z.minutes, "minute", 0, 59), rL(Z.seconds, "seconds", 0, 60), sW6(Z.fractionalMilliseconds)));
  }, "buildDate");
  var cW6 = x2(A => {
    let B = new Date().getUTCFullYear();
    let Q = Math.floor(B / 100) * 100 + Ut(Et(A));
    if (Q < B) {
      return Q + 100;
    }
    return Q;
  }, "parseTwoDigitYear");
  var lW6 = 1576800000000;
  var pW6 = x2(A => {
    if (A.getTime() - new Date().getTime() > lW6) {
      return new Date(Date.UTC(A.getUTCFullYear() - 100, A.getUTCMonth(), A.getUTCDate(), A.getUTCHours(), A.getUTCMinutes(), A.getUTCSeconds(), A.getUTCMilliseconds()));
    }
    return A;
  }, "adjustRfc850Year");
  var uX0 = x2(A => {
    let B = sX0.indexOf(A);
    if (B < 0) {
      throw new TypeError(`Invalid month: ${A}`);
    }
    return B + 1;
  }, "parseMonthByShortName");
  var iW6 = [31, 28, 31, 30, 31, 30, 31, 31, 30, 31, 30, 31];
  var nW6 = x2((A, B, Q) => {
    let Z = iW6[B];
    if (B === 1 && aW6(A)) {
      Z = 29;
    }
    if (Q > Z) {
      throw new TypeError(`Invalid day for ${sX0[B]} in ${A}: ${Q}`);
    }
  }, "validateDayOfMonth");
  var aW6 = x2(A => {
    return A % 4 === 0 && (A % 100 !== 0 || A % 400 === 0);
  }, "isLeapYear");
  var rL = x2((A, B, Q, Z) => {
    let G = Am2(Et(A));
    if (G < Q || G > Z) {
      throw new TypeError(`${B} must be between ${Q} and ${Z}, inclusive`);
    }
    return G;
  }, "parseDateValue");
  var sW6 = x2(A => {
    if (A === null || A === undefined) {
      return 0;
    }
    return ou2("0." + A) * 1000;
  }, "parseMilliseconds");
  var rW6 = x2(A => {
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
  var Et = x2(A => {
    let B = 0;
    while (B < A.length - 1 && A.charAt(B) === "0") {
      B++;
    }
    if (B === 0) {
      return A;
    }
    return A.slice(B);
  }, "stripLeadingZeroes");
  var oW6 = class A extends Error {
    static {
      x2(this, "ServiceException");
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
  var Qm2 = x2((A, B = {}) => {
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
  var Zm2 = x2(({
    output: A,
    parsedBody: B,
    exceptionCtor: Q,
    errorCode: Z
  }) => {
    let G = eW6(A);
    let Y = G.httpStatusCode ? G.httpStatusCode + "" : undefined;
    let I = new Q({
      name: B?.code || B?.Code || Z || Y || "UnknownError",
      $fault: "client",
      $metadata: G
    });
    throw Qm2(I, B);
  }, "throwDefaultError");
  var tW6 = x2(A => {
    return ({
      output: B,
      parsedBody: Q,
      errorCode: Z
    }) => {
      Zm2({
        output: B,
        parsedBody: Q,
        exceptionCtor: A,
        errorCode: Z
      });
    };
  }, "withBaseException");
  var eW6 = x2(A => ({
    httpStatusCode: A.statusCode,
    requestId: A.headers["x-amzn-requestid"] ?? A.headers["x-amzn-request-id"] ?? A.headers["x-amz-request-id"],
    extendedRequestId: A.headers["x-amz-id-2"],
    cfId: A.headers["x-amz-cf-id"]
  }), "deserializeMetadata");
  var AJ6 = x2(A => {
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
  var iu2 = false;
  var BJ6 = x2(A => {
    if (A && !iu2 && parseInt(A.substring(1, A.indexOf("."))) < 16) {
      iu2 = true;
    }
  }, "emitWarningIfUnsupportedVersion");
  var QJ6 = x2(A => {
    let B = [];
    for (let Q in mX0.AlgorithmId) {
      let Z = mX0.AlgorithmId[Q];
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
  var ZJ6 = x2(A => {
    let B = {};
    A.checksumAlgorithms().forEach(Q => {
      B[Q.algorithmId()] = Q.checksumConstructor();
    });
    return B;
  }, "resolveChecksumRuntimeConfig");
  var GJ6 = x2(A => {
    return {
      setRetryStrategy(B) {
        A.retryStrategy = B;
      },
      retryStrategy() {
        return A.retryStrategy;
      }
    };
  }, "getRetryConfiguration");
  var YJ6 = x2(A => {
    let B = {};
    B.retryStrategy = A.retryStrategy();
    return B;
  }, "resolveRetryRuntimeConfig");
  var Gm2 = x2(A => {
    return Object.assign(QJ6(A), GJ6(A));
  }, "getDefaultExtensionConfiguration");
  var IJ6 = Gm2;
  var WJ6 = x2(A => {
    return Object.assign(ZJ6(A), YJ6(A));
  }, "resolveDefaultRuntimeConfig");
  var JJ6 = x2(A => Array.isArray(A) ? A : [A], "getArrayIfSingleItem");
  var Ym2 = x2(A => {
    for (let Q in A) {
      if (A.hasOwnProperty(Q) && A[Q]["#text"] !== undefined) {
        A[Q] = A[Q]["#text"];
      } else if (typeof A[Q] === "object" && A[Q] !== null) {
        A[Q] = Ym2(A[Q]);
      }
    }
    return A;
  }, "getValueFromTextNode");
  var XJ6 = x2(A => {
    return A != null;
  }, "isSerializableHeaderValue");
  var xu = x2(function A(B) {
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
  xu.from = A => {
    if (A && typeof A === "object" && (A instanceof xu || "deserializeJSON" in A)) {
      return A;
    } else if (typeof A === "string" || Object.getPrototypeOf(A) === String.prototype) {
      return xu(String(A));
    }
    return xu(JSON.stringify(A));
  };
  xu.fromObject = xu.from;
  var FJ6 = class {
    static {
      x2(this, "NoOpLogger");
    }
    trace() {}
    debug() {}
    info() {}
    warn() {}
    error() {}
  };
  function rX0(A, B, Q) {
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
        return HJ6(Z, G, Y);
      } else {
        Y = B;
      }
    }
    for (let I of Object.keys(Y)) {
      if (!Array.isArray(Y[I])) {
        Z[I] = Y[I];
        continue;
      }
      Im2(Z, null, Y, I);
    }
    return Z;
  }
  x2(rX0, "map");
  var VJ6 = x2(A => {
    let B = {};
    for (let [Q, Z] of Object.entries(A || {})) {
      B[Q] = [, Z];
    }
    return B;
  }, "convertMap");
  var KJ6 = x2((A, B) => {
    let Q = {};
    for (let Z in B) {
      Im2(Q, A, B, Z);
    }
    return Q;
  }, "take");
  var HJ6 = x2((A, B, Q) => {
    return rX0(A, Object.entries(Q).reduce((Z, [G, Y]) => {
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
  var Im2 = x2((A, B, Q, Z) => {
    if (B !== null) {
      let I = Q[Z];
      if (typeof I === "function") {
        I = [, I];
      }
      let [W = zJ6, J = DJ6, X = Z] = I;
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
  var zJ6 = x2(A => A != null, "nonNullish");
  var DJ6 = x2(A => A, "pass");
  function Wm2(A) {
    if (A.includes(",") || A.includes("\"")) {
      A = `"${A.replace(/"/g, "\\\"")}"`;
    }
    return A;
  }
  x2(Wm2, "quoteHeader");
  var CJ6 = x2(A => {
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
  var UJ6 = x2(A => A.toISOString().replace(".000Z", "Z"), "serializeDateTime");
  var pX0 = x2(A => {
    if (A == null) {
      return {};
    }
    if (Array.isArray(A)) {
      return A.filter(B => B != null).map(pX0);
    }
    if (typeof A === "object") {
      let B = {};
      for (let Q of Object.keys(A)) {
        if (A[Q] == null) {
          continue;
        }
        B[Q] = pX0(A[Q]);
      }
      return B;
    }
    return A;
  }, "_json");
  function Jm2(A, B, Q) {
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
  x2(Jm2, "splitEvery");
  var EJ6 = x2(A => {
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