(DU8, UuA) => {
  var {
    defineProperty: oE1,
    getOwnPropertyDescriptor: ps9,
    getOwnPropertyNames: is9
  } = Object;
  var ns9 = Object.prototype.hasOwnProperty;
  var y2 = (A, B) => oE1(A, "name", {
    value: B,
    configurable: true
  });
  var as9 = (A, B) => {
    for (var Q in B) {
      oE1(A, Q, {
        get: B[Q],
        enumerable: true
      });
    }
  };
  var ss9 = (A, B, Q, Z) => {
    if (B && typeof B === "object" || typeof B === "function") {
      for (let G of is9(B)) {
        if (!ns9.call(A, G) && G !== Q) {
          oE1(A, G, {
            get: () => B[G],
            enumerable: !(Z = ps9(B, G)) || Z.enumerable
          });
        }
      }
    }
    return A;
  };
  var rs9 = A => ss9(oE1({}, "__esModule", {
    value: true
  }), A);
  var BuA = {};
  as9(BuA, {
    Client: () => os9,
    Command: () => ZuA,
    LazyJsonString: () => ph,
    NoOpLogger: () => nr9,
    SENSITIVE_STRING: () => es9,
    ServiceException: () => xr9,
    _json: () => j20,
    collectBody: () => M20.collectBody,
    convertMap: () => ar9,
    createAggregatedClient: () => Ar9,
    dateToUtcString: () => XuA,
    decorateServiceException: () => FuA,
    emitWarningIfUnsupportedVersion: () => hr9,
    expectBoolean: () => Qr9,
    expectByte: () => S20,
    expectFloat32: () => sE1,
    expectInt: () => Gr9,
    expectInt32: () => T20,
    expectLong: () => N41,
    expectNonNull: () => Ir9,
    expectNumber: () => q41,
    expectObject: () => GuA,
    expectShort: () => P20,
    expectString: () => Wr9,
    expectUnion: () => Jr9,
    extendedEncodeURIComponent: () => M20.extendedEncodeURIComponent,
    getArrayIfSingleItem: () => pr9,
    getDefaultClientConfiguration: () => cr9,
    getDefaultExtensionConfiguration: () => KuA,
    getValueFromTextNode: () => HuA,
    handleFloat: () => Vr9,
    isSerializableHeaderValue: () => ir9,
    limitedParseDouble: () => _20,
    limitedParseFloat: () => Kr9,
    limitedParseFloat32: () => Hr9,
    loadConfigsForDefaultMode: () => fr9,
    logger: () => L41,
    map: () => v20,
    parseBoolean: () => Br9,
    parseEpochTimestamp: () => Or9,
    parseRfc3339DateTime: () => Er9,
    parseRfc3339DateTimeWithOffset: () => wr9,
    parseRfc7231DateTime: () => Mr9,
    quoteHeader: () => DuA,
    resolveDefaultRuntimeConfig: () => lr9,
    resolvedPath: () => M20.resolvedPath,
    serializeDateTime: () => Ao9,
    serializeFloat: () => er9,
    splitEvery: () => CuA,
    splitHeader: () => Bo9,
    strictParseByte: () => JuA,
    strictParseDouble: () => k20,
    strictParseFloat: () => Xr9,
    strictParseFloat32: () => YuA,
    strictParseInt: () => zr9,
    strictParseInt32: () => Dr9,
    strictParseLong: () => WuA,
    strictParseShort: () => Aa,
    take: () => sr9,
    throwDefaultError: () => VuA,
    withBaseException: () => vr9
  });
  UuA.exports = rs9(BuA);
  var QuA = _$();
  var os9 = class {
    constructor(A) {
      this.config = A;
      this.middlewareStack = QuA.constructStack();
    }
    static {
      y2(this, "Client");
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
  var M20 = j6();
  var R20 = L20();
  var ZuA = class {
    constructor() {
      this.middlewareStack = QuA.constructStack();
    }
    static {
      y2(this, "Command");
    }
    static classBuilder() {
      return new ts9();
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
        [R20.SMITHY_CONTEXT_KEY]: {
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
  var ts9 = class {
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
      y2(this, "ClassBuilder");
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
      return B = class extends ZuA {
        constructor(...[Q]) {
          super();
          this.serialize = A._serializer;
          this.deserialize = A._deserializer;
          this.input = Q ?? {};
          A._init(this);
        }
        static {
          y2(this, "CommandRef");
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
  var es9 = "***SensitiveInformation***";
  var Ar9 = y2((A, B) => {
    for (let Q of Object.keys(A)) {
      let Z = A[Q];
      let G = y2(async function (I, W, J) {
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
  var Br9 = y2(A => {
    switch (A) {
      case "true":
        return true;
      case "false":
        return false;
      default:
        throw new Error(`Unable to parse boolean value "${A}"`);
    }
  }, "parseBoolean");
  var Qr9 = y2(A => {
    if (A === null || A === undefined) {
      return;
    }
    if (typeof A === "number") {
      if (A === 0 || A === 1) {
        L41.warn(rE1(`Expected boolean, got ${typeof A}: ${A}`));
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
        L41.warn(rE1(`Expected boolean, got ${typeof A}: ${A}`));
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
  var q41 = y2(A => {
    if (A === null || A === undefined) {
      return;
    }
    if (typeof A === "string") {
      let B = parseFloat(A);
      if (!Number.isNaN(B)) {
        if (String(B) !== String(A)) {
          L41.warn(rE1(`Expected number but observed string: ${A}`));
        }
        return B;
      }
    }
    if (typeof A === "number") {
      return A;
    }
    throw new TypeError(`Expected number, got ${typeof A}: ${A}`);
  }, "expectNumber");
  var Zr9 = Math.ceil(3.4028234663852886e+38);
  var sE1 = y2(A => {
    let B = q41(A);
    if (B !== undefined && !Number.isNaN(B) && B !== Infinity && B !== -Infinity) {
      if (Math.abs(B) > Zr9) {
        throw new TypeError(`Expected 32-bit float, got ${A}`);
      }
    }
    return B;
  }, "expectFloat32");
  var N41 = y2(A => {
    if (A === null || A === undefined) {
      return;
    }
    if (Number.isInteger(A) && !Number.isNaN(A)) {
      return A;
    }
    throw new TypeError(`Expected integer, got ${typeof A}: ${A}`);
  }, "expectLong");
  var Gr9 = N41;
  var T20 = y2(A => y20(A, 32), "expectInt32");
  var P20 = y2(A => y20(A, 16), "expectShort");
  var S20 = y2(A => y20(A, 8), "expectByte");
  var y20 = y2((A, B) => {
    let Q = N41(A);
    if (Q !== undefined && Yr9(Q, B) !== Q) {
      throw new TypeError(`Expected ${B}-bit integer, got ${A}`);
    }
    return Q;
  }, "expectSizedInt");
  var Yr9 = y2((A, B) => {
    switch (B) {
      case 32:
        return Int32Array.of(A)[0];
      case 16:
        return Int16Array.of(A)[0];
      case 8:
        return Int8Array.of(A)[0];
    }
  }, "castInt");
  var Ir9 = y2((A, B) => {
    if (A === null || A === undefined) {
      if (B) {
        throw new TypeError(`Expected a non-null value for ${B}`);
      }
      throw new TypeError("Expected a non-null value");
    }
    return A;
  }, "expectNonNull");
  var GuA = y2(A => {
    if (A === null || A === undefined) {
      return;
    }
    if (typeof A === "object" && !Array.isArray(A)) {
      return A;
    }
    let B = Array.isArray(A) ? "array" : typeof A;
    throw new TypeError(`Expected object, got ${B}: ${A}`);
  }, "expectObject");
  var Wr9 = y2(A => {
    if (A === null || A === undefined) {
      return;
    }
    if (typeof A === "string") {
      return A;
    }
    if (["boolean", "number", "bigint"].includes(typeof A)) {
      L41.warn(rE1(`Expected string, got ${typeof A}: ${A}`));
      return String(A);
    }
    throw new TypeError(`Expected string, got ${typeof A}: ${A}`);
  }, "expectString");
  var Jr9 = y2(A => {
    if (A === null || A === undefined) {
      return;
    }
    let B = GuA(A);
    let Q = Object.entries(B).filter(([, Z]) => Z != null).map(([Z]) => Z);
    if (Q.length === 0) {
      throw new TypeError("Unions must have exactly one non-null member. None were found.");
    }
    if (Q.length > 1) {
      throw new TypeError(`Unions must have exactly one non-null member. Keys ${Q} were not null.`);
    }
    return B;
  }, "expectUnion");
  var k20 = y2(A => {
    if (typeof A == "string") {
      return q41(Qa(A));
    }
    return q41(A);
  }, "strictParseDouble");
  var Xr9 = k20;
  var YuA = y2(A => {
    if (typeof A == "string") {
      return sE1(Qa(A));
    }
    return sE1(A);
  }, "strictParseFloat32");
  var Fr9 = /(-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?)|(-?Infinity)|(NaN)/g;
  var Qa = y2(A => {
    let B = A.match(Fr9);
    if (B === null || B[0].length !== A.length) {
      throw new TypeError("Expected real number, got implicit NaN");
    }
    return parseFloat(A);
  }, "parseNumber");
  var _20 = y2(A => {
    if (typeof A == "string") {
      return IuA(A);
    }
    return q41(A);
  }, "limitedParseDouble");
  var Vr9 = _20;
  var Kr9 = _20;
  var Hr9 = y2(A => {
    if (typeof A == "string") {
      return IuA(A);
    }
    return sE1(A);
  }, "limitedParseFloat32");
  var IuA = y2(A => {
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
  var WuA = y2(A => {
    if (typeof A === "string") {
      return N41(Qa(A));
    }
    return N41(A);
  }, "strictParseLong");
  var zr9 = WuA;
  var Dr9 = y2(A => {
    if (typeof A === "string") {
      return T20(Qa(A));
    }
    return T20(A);
  }, "strictParseInt32");
  var Aa = y2(A => {
    if (typeof A === "string") {
      return P20(Qa(A));
    }
    return P20(A);
  }, "strictParseShort");
  var JuA = y2(A => {
    if (typeof A === "string") {
      return S20(Qa(A));
    }
    return S20(A);
  }, "strictParseByte");
  var rE1 = y2(A => {
    return String(new TypeError(A).stack || A).split(`
`).slice(0, 5).filter(B => !B.includes("stackTraceWarning")).join(`
`);
  }, "stackTraceWarning");
  var L41 = {
    warn: console.warn
  };
  var Cr9 = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"];
  var x20 = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];
  function XuA(A) {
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
    return `${Cr9[Z]}, ${J} ${x20[Q]} ${B} ${X}:${F}:${V} GMT`;
  }
  y2(XuA, "dateToUtcString");
  var Ur9 = new RegExp(/^(\d{4})-(\d{2})-(\d{2})[tT](\d{2}):(\d{2}):(\d{2})(?:\.(\d+))?[zZ]$/);
  var Er9 = y2(A => {
    if (A === null || A === undefined) {
      return;
    }
    if (typeof A !== "string") {
      throw new TypeError("RFC-3339 date-times must be expressed as strings");
    }
    let B = Ur9.exec(A);
    if (!B) {
      throw new TypeError("Invalid RFC-3339 date-time value");
    }
    let [Q, Z, G, Y, I, W, J, X] = B;
    let F = Aa(Ba(Z));
    let V = lN(G, "month", 1, 12);
    let K = lN(Y, "day", 1, 31);
    return w41(F, V, K, {
      hours: I,
      minutes: W,
      seconds: J,
      fractionalMilliseconds: X
    });
  }, "parseRfc3339DateTime");
  var $r9 = new RegExp(/^(\d{4})-(\d{2})-(\d{2})[tT](\d{2}):(\d{2}):(\d{2})(?:\.(\d+))?(([-+]\d{2}\:\d{2})|[zZ])$/);
  var wr9 = y2(A => {
    if (A === null || A === undefined) {
      return;
    }
    if (typeof A !== "string") {
      throw new TypeError("RFC-3339 date-times must be expressed as strings");
    }
    let B = $r9.exec(A);
    if (!B) {
      throw new TypeError("Invalid RFC-3339 date-time value");
    }
    let [Q, Z, G, Y, I, W, J, X, F] = B;
    let V = Aa(Ba(Z));
    let K = lN(G, "month", 1, 12);
    let H = lN(Y, "day", 1, 31);
    let z = w41(V, K, H, {
      hours: I,
      minutes: W,
      seconds: J,
      fractionalMilliseconds: X
    });
    if (F.toUpperCase() != "Z") {
      z.setTime(z.getTime() - _r9(F));
    }
    return z;
  }, "parseRfc3339DateTimeWithOffset");
  var qr9 = new RegExp(/^(?:Mon|Tue|Wed|Thu|Fri|Sat|Sun), (\d{2}) (Jan|Feb|Mar|Apr|May|Jun|Jul|Aug|Sep|Oct|Nov|Dec) (\d{4}) (\d{1,2}):(\d{2}):(\d{2})(?:\.(\d+))? GMT$/);
  var Nr9 = new RegExp(/^(?:Monday|Tuesday|Wednesday|Thursday|Friday|Saturday|Sunday), (\d{2})-(Jan|Feb|Mar|Apr|May|Jun|Jul|Aug|Sep|Oct|Nov|Dec)-(\d{2}) (\d{1,2}):(\d{2}):(\d{2})(?:\.(\d+))? GMT$/);
  var Lr9 = new RegExp(/^(?:Mon|Tue|Wed|Thu|Fri|Sat|Sun) (Jan|Feb|Mar|Apr|May|Jun|Jul|Aug|Sep|Oct|Nov|Dec) ( [1-9]|\d{2}) (\d{1,2}):(\d{2}):(\d{2})(?:\.(\d+))? (\d{4})$/);
  var Mr9 = y2(A => {
    if (A === null || A === undefined) {
      return;
    }
    if (typeof A !== "string") {
      throw new TypeError("RFC-7231 date-times must be expressed as strings");
    }
    let B = qr9.exec(A);
    if (B) {
      let [Q, Z, G, Y, I, W, J, X] = B;
      return w41(Aa(Ba(Y)), O20(G), lN(Z, "day", 1, 31), {
        hours: I,
        minutes: W,
        seconds: J,
        fractionalMilliseconds: X
      });
    }
    B = Nr9.exec(A);
    if (B) {
      let [Q, Z, G, Y, I, W, J, X] = B;
      return Pr9(w41(Rr9(Y), O20(G), lN(Z, "day", 1, 31), {
        hours: I,
        minutes: W,
        seconds: J,
        fractionalMilliseconds: X
      }));
    }
    B = Lr9.exec(A);
    if (B) {
      let [Q, Z, G, Y, I, W, J, X] = B;
      return w41(Aa(Ba(X)), O20(Z), lN(G.trimLeft(), "day", 1, 31), {
        hours: Y,
        minutes: I,
        seconds: W,
        fractionalMilliseconds: J
      });
    }
    throw new TypeError("Invalid RFC-7231 date-time value");
  }, "parseRfc7231DateTime");
  var Or9 = y2(A => {
    if (A === null || A === undefined) {
      return;
    }
    let B;
    if (typeof A === "number") {
      B = A;
    } else if (typeof A === "string") {
      B = k20(A);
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
  var w41 = y2((A, B, Q, Z) => {
    let G = B - 1;
    jr9(A, G, Q);
    return new Date(Date.UTC(A, G, Q, lN(Z.hours, "hour", 0, 23), lN(Z.minutes, "minute", 0, 59), lN(Z.seconds, "seconds", 0, 60), kr9(Z.fractionalMilliseconds)));
  }, "buildDate");
  var Rr9 = y2(A => {
    let B = new Date().getUTCFullYear();
    let Q = Math.floor(B / 100) * 100 + Aa(Ba(A));
    if (Q < B) {
      return Q + 100;
    }
    return Q;
  }, "parseTwoDigitYear");
  var Tr9 = 1576800000000;
  var Pr9 = y2(A => {
    if (A.getTime() - new Date().getTime() > Tr9) {
      return new Date(Date.UTC(A.getUTCFullYear() - 100, A.getUTCMonth(), A.getUTCDate(), A.getUTCHours(), A.getUTCMinutes(), A.getUTCSeconds(), A.getUTCMilliseconds()));
    }
    return A;
  }, "adjustRfc850Year");
  var O20 = y2(A => {
    let B = x20.indexOf(A);
    if (B < 0) {
      throw new TypeError(`Invalid month: ${A}`);
    }
    return B + 1;
  }, "parseMonthByShortName");
  var Sr9 = [31, 28, 31, 30, 31, 30, 31, 31, 30, 31, 30, 31];
  var jr9 = y2((A, B, Q) => {
    let Z = Sr9[B];
    if (B === 1 && yr9(A)) {
      Z = 29;
    }
    if (Q > Z) {
      throw new TypeError(`Invalid day for ${x20[B]} in ${A}: ${Q}`);
    }
  }, "validateDayOfMonth");
  var yr9 = y2(A => {
    return A % 4 === 0 && (A % 100 !== 0 || A % 400 === 0);
  }, "isLeapYear");
  var lN = y2((A, B, Q, Z) => {
    let G = JuA(Ba(A));
    if (G < Q || G > Z) {
      throw new TypeError(`${B} must be between ${Q} and ${Z}, inclusive`);
    }
    return G;
  }, "parseDateValue");
  var kr9 = y2(A => {
    if (A === null || A === undefined) {
      return 0;
    }
    return YuA("0." + A) * 1000;
  }, "parseMilliseconds");
  var _r9 = y2(A => {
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
  var Ba = y2(A => {
    let B = 0;
    while (B < A.length - 1 && A.charAt(B) === "0") {
      B++;
    }
    if (B === 0) {
      return A;
    }
    return A.slice(B);
  }, "stripLeadingZeroes");
  var xr9 = class A extends Error {
    static {
      y2(this, "ServiceException");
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
  var FuA = y2((A, B = {}) => {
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
  var VuA = y2(({
    output: A,
    parsedBody: B,
    exceptionCtor: Q,
    errorCode: Z
  }) => {
    let G = br9(A);
    let Y = G.httpStatusCode ? G.httpStatusCode + "" : undefined;
    let I = new Q({
      name: B?.code || B?.Code || Z || Y || "UnknownError",
      $fault: "client",
      $metadata: G
    });
    throw FuA(I, B);
  }, "throwDefaultError");
  var vr9 = y2(A => {
    return ({
      output: B,
      parsedBody: Q,
      errorCode: Z
    }) => {
      VuA({
        output: B,
        parsedBody: Q,
        exceptionCtor: A,
        errorCode: Z
      });
    };
  }, "withBaseException");
  var br9 = y2(A => ({
    httpStatusCode: A.statusCode,
    requestId: A.headers["x-amzn-requestid"] ?? A.headers["x-amzn-request-id"] ?? A.headers["x-amz-request-id"],
    extendedRequestId: A.headers["x-amz-id-2"],
    cfId: A.headers["x-amz-cf-id"]
  }), "deserializeMetadata");
  var fr9 = y2(A => {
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
  var AuA = false;
  var hr9 = y2(A => {
    if (A && !AuA && parseInt(A.substring(1, A.indexOf("."))) < 16) {
      AuA = true;
    }
  }, "emitWarningIfUnsupportedVersion");
  var gr9 = y2(A => {
    let B = [];
    for (let Q in R20.AlgorithmId) {
      let Z = R20.AlgorithmId[Q];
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
  var ur9 = y2(A => {
    let B = {};
    A.checksumAlgorithms().forEach(Q => {
      B[Q.algorithmId()] = Q.checksumConstructor();
    });
    return B;
  }, "resolveChecksumRuntimeConfig");
  var mr9 = y2(A => {
    return {
      setRetryStrategy(B) {
        A.retryStrategy = B;
      },
      retryStrategy() {
        return A.retryStrategy;
      }
    };
  }, "getRetryConfiguration");
  var dr9 = y2(A => {
    let B = {};
    B.retryStrategy = A.retryStrategy();
    return B;
  }, "resolveRetryRuntimeConfig");
  var KuA = y2(A => {
    return Object.assign(gr9(A), mr9(A));
  }, "getDefaultExtensionConfiguration");
  var cr9 = KuA;
  var lr9 = y2(A => {
    return Object.assign(ur9(A), dr9(A));
  }, "resolveDefaultRuntimeConfig");
  var pr9 = y2(A => Array.isArray(A) ? A : [A], "getArrayIfSingleItem");
  var HuA = y2(A => {
    for (let Q in A) {
      if (A.hasOwnProperty(Q) && A[Q]["#text"] !== undefined) {
        A[Q] = A[Q]["#text"];
      } else if (typeof A[Q] === "object" && A[Q] !== null) {
        A[Q] = HuA(A[Q]);
      }
    }
    return A;
  }, "getValueFromTextNode");
  var ir9 = y2(A => {
    return A != null;
  }, "isSerializableHeaderValue");
  var ph = y2(function A(B) {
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
  ph.from = A => {
    if (A && typeof A === "object" && (A instanceof ph || "deserializeJSON" in A)) {
      return A;
    } else if (typeof A === "string" || Object.getPrototypeOf(A) === String.prototype) {
      return ph(String(A));
    }
    return ph(JSON.stringify(A));
  };
  ph.fromObject = ph.from;
  var nr9 = class {
    static {
      y2(this, "NoOpLogger");
    }
    trace() {}
    debug() {}
    info() {}
    warn() {}
    error() {}
  };
  function v20(A, B, Q) {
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
        return rr9(Z, G, Y);
      } else {
        Y = B;
      }
    }
    for (let I of Object.keys(Y)) {
      if (!Array.isArray(Y[I])) {
        Z[I] = Y[I];
        continue;
      }
      zuA(Z, null, Y, I);
    }
    return Z;
  }
  y2(v20, "map");
  var ar9 = y2(A => {
    let B = {};
    for (let [Q, Z] of Object.entries(A || {})) {
      B[Q] = [, Z];
    }
    return B;
  }, "convertMap");
  var sr9 = y2((A, B) => {
    let Q = {};
    for (let Z in B) {
      zuA(Q, A, B, Z);
    }
    return Q;
  }, "take");
  var rr9 = y2((A, B, Q) => {
    return v20(A, Object.entries(Q).reduce((Z, [G, Y]) => {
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
  var zuA = y2((A, B, Q, Z) => {
    if (B !== null) {
      let I = Q[Z];
      if (typeof I === "function") {
        I = [, I];
      }
      let [W = or9, J = tr9, X = Z] = I;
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
  var or9 = y2(A => A != null, "nonNullish");
  var tr9 = y2(A => A, "pass");
  function DuA(A) {
    if (A.includes(",") || A.includes("\"")) {
      A = `"${A.replace(/"/g, "\\\"")}"`;
    }
    return A;
  }
  y2(DuA, "quoteHeader");
  var er9 = y2(A => {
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
  var Ao9 = y2(A => A.toISOString().replace(".000Z", "Z"), "serializeDateTime");
  var j20 = y2(A => {
    if (A == null) {
      return {};
    }
    if (Array.isArray(A)) {
      return A.filter(B => B != null).map(j20);
    }
    if (typeof A === "object") {
      let B = {};
      for (let Q of Object.keys(A)) {
        if (A[Q] == null) {
          continue;
        }
        B[Q] = j20(A[Q]);
      }
      return B;
    }
    return A;
  }, "_json");
  function CuA(A, B, Q) {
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
  y2(CuA, "splitEvery");
  var Bo9 = y2(A => {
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