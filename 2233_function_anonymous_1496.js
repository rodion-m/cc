(pl8, Gh2) => {
  var {
    defineProperty: vP1,
    getOwnPropertyDescriptor: WZ6,
    getOwnPropertyNames: JZ6
  } = Object;
  var XZ6 = Object.prototype.hasOwnProperty;
  var _2 = (A, B) => vP1(A, "name", {
    value: B,
    configurable: true
  });
  var FZ6 = (A, B) => {
    for (var Q in B) {
      vP1(A, Q, {
        get: B[Q],
        enumerable: true
      });
    }
  };
  var VZ6 = (A, B, Q, Z) => {
    if (B && typeof B === "object" || typeof B === "function") {
      for (let G of JZ6(B)) {
        if (!XZ6.call(A, G) && G !== Q) {
          vP1(A, G, {
            get: () => B[G],
            enumerable: !(Z = WZ6(B, G)) || Z.enumerable
          });
        }
      }
    }
    return A;
  };
  var KZ6 = A => VZ6(vP1({}, "__esModule", {
    value: true
  }), A);
  var ff2 = {};
  FZ6(ff2, {
    Client: () => zZ6,
    Command: () => df2,
    LazyJsonString: () => FG6,
    NoOpLogger: () => HZ6,
    SENSITIVE_STRING: () => UZ6,
    ServiceException: () => tZ6,
    StringWrapper: () => Y31,
    _json: () => $X0,
    collectBody: () => DZ6,
    convertMap: () => VG6,
    createAggregatedClient: () => EZ6,
    dateToUtcString: () => sf2,
    decorateServiceException: () => of2,
    emitWarningIfUnsupportedVersion: () => QG6,
    expectBoolean: () => wZ6,
    expectByte: () => EX0,
    expectFloat32: () => kP1,
    expectInt: () => NZ6,
    expectInt32: () => CX0,
    expectLong: () => Z31,
    expectNonNull: () => MZ6,
    expectNumber: () => Q31,
    expectObject: () => lf2,
    expectShort: () => UX0,
    expectString: () => OZ6,
    expectUnion: () => RZ6,
    extendedEncodeURIComponent: () => xP1,
    getArrayIfSingleItem: () => XG6,
    getDefaultClientConfiguration: () => WG6,
    getDefaultExtensionConfiguration: () => ef2,
    getValueFromTextNode: () => Ah2,
    handleFloat: () => SZ6,
    limitedParseDouble: () => NX0,
    limitedParseFloat: () => jZ6,
    limitedParseFloat32: () => yZ6,
    loadConfigsForDefaultMode: () => BG6,
    logger: () => G31,
    map: () => MX0,
    parseBoolean: () => $Z6,
    parseEpochTimestamp: () => cZ6,
    parseRfc3339DateTime: () => bZ6,
    parseRfc3339DateTimeWithOffset: () => hZ6,
    parseRfc7231DateTime: () => dZ6,
    resolveDefaultRuntimeConfig: () => JG6,
    resolvedPath: () => CG6,
    serializeFloat: () => UG6,
    splitEvery: () => Zh2,
    strictParseByte: () => af2,
    strictParseDouble: () => qX0,
    strictParseFloat: () => TZ6,
    strictParseFloat32: () => pf2,
    strictParseInt: () => kZ6,
    strictParseInt32: () => _Z6,
    strictParseLong: () => nf2,
    strictParseShort: () => Ft,
    take: () => KG6,
    throwDefaultError: () => tf2,
    withBaseException: () => eZ6
  });
  Gh2.exports = KZ6(ff2);
  var hf2 = class A {
    trace() {}
    debug() {}
    info() {}
    warn() {}
    error() {}
  };
  _2(hf2, "NoOpLogger");
  var HZ6 = hf2;
  var gf2 = ub2();
  var uf2 = class A {
    constructor(B) {
      this.middlewareStack = gf2.constructStack();
      this.config = B;
    }
    send(B, Q, Z) {
      let G = typeof Q !== "function" ? Q : undefined;
      let Y = typeof Q === "function" ? Q : Z;
      let I = B.resolveMiddleware(this.middlewareStack, this.config, G);
      if (Y) {
        I(B).then(W => Y(null, W.output), W => Y(W)).catch(() => {});
      } else {
        return I(B).then(W => W.output);
      }
    }
    destroy() {
      if (this.config.requestHandler.destroy) {
        this.config.requestHandler.destroy();
      }
    }
  };
  _2(uf2, "Client");
  var zZ6 = uf2;
  var HX0 = vf2();
  var DZ6 = _2(async (A = new Uint8Array(), B) => {
    if (A instanceof Uint8Array) {
      return HX0.Uint8ArrayBlobAdapter.mutate(A);
    }
    if (!A) {
      return HX0.Uint8ArrayBlobAdapter.mutate(new Uint8Array());
    }
    let Q = B.streamCollector(A);
    return HX0.Uint8ArrayBlobAdapter.mutate(await Q);
  }, "collectBody");
  var DX0 = PJ0();
  var mf2 = class A {
    constructor() {
      this.middlewareStack = gf2.constructStack();
    }
    static classBuilder() {
      return new CZ6();
    }
    resolveMiddlewareWithContext(B, Q, Z, {
      middlewareFn: G,
      clientName: Y,
      commandName: I,
      inputFilterSensitiveLog: W,
      outputFilterSensitiveLog: J,
      smithyContext: X,
      additionalContext: F,
      CommandCtor: V
    }) {
      for (let C of G.bind(this)(V, B, Q, Z)) {
        this.middlewareStack.use(C);
      }
      let K = B.concat(this.middlewareStack);
      let {
        logger: H
      } = Q;
      let z = {
        logger: H,
        clientName: Y,
        commandName: I,
        inputFilterSensitiveLog: W,
        outputFilterSensitiveLog: J,
        [DX0.SMITHY_CONTEXT_KEY]: {
          ...X
        },
        ...F
      };
      let {
        requestHandler: D
      } = Q;
      return K.resolve(C => D.handle(C.request, Z || {}), z);
    }
  };
  _2(mf2, "Command");
  var df2 = mf2;
  var cf2 = class A {
    constructor() {
      this._init = () => {};
      this._ep = {};
      this._middlewareFn = () => [];
      this._commandName = "";
      this._clientName = "";
      this._additionalContext = {};
      this._smithyContext = {};
      this._inputFilterSensitiveLog = B => B;
      this._outputFilterSensitiveLog = B => B;
      this._serializer = null;
      this._deserializer = null;
    }
    init(B) {
      this._init = B;
    }
    ep(B) {
      this._ep = B;
      return this;
    }
    m(B) {
      this._middlewareFn = B;
      return this;
    }
    s(B, Q, Z = {}) {
      this._smithyContext = {
        service: B,
        operation: Q,
        ...Z
      };
      return this;
    }
    c(B = {}) {
      this._additionalContext = B;
      return this;
    }
    n(B, Q) {
      this._clientName = B;
      this._commandName = Q;
      return this;
    }
    f(B = Z => Z, Q = Z => Z) {
      this._inputFilterSensitiveLog = B;
      this._outputFilterSensitiveLog = Q;
      return this;
    }
    ser(B) {
      this._serializer = B;
      return this;
    }
    de(B) {
      this._deserializer = B;
      return this;
    }
    build() {
      var B;
      let Q = this;
      let Z;
      B = class extends df2 {
        constructor(...[G]) {
          super();
          this.serialize = Q._serializer;
          this.deserialize = Q._deserializer;
          this.input = G ?? {};
          Q._init(this);
        }
        static getEndpointParameterInstructions() {
          return Q._ep;
        }
        resolveMiddleware(G, Y, I) {
          return this.resolveMiddlewareWithContext(G, Y, I, {
            CommandCtor: Z,
            middlewareFn: Q._middlewareFn,
            clientName: Q._clientName,
            commandName: Q._commandName,
            inputFilterSensitiveLog: Q._inputFilterSensitiveLog,
            outputFilterSensitiveLog: Q._outputFilterSensitiveLog,
            smithyContext: Q._smithyContext,
            additionalContext: Q._additionalContext
          });
        }
      };
      _2(B, "CommandRef");
      return Z = B;
    }
  };
  _2(cf2, "ClassBuilder");
  var CZ6 = cf2;
  var UZ6 = "***SensitiveInformation***";
  var EZ6 = _2((A, B) => {
    for (let Q of Object.keys(A)) {
      let Z = A[Q];
      let G = _2(async function (I, W, J) {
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
  var $Z6 = _2(A => {
    switch (A) {
      case "true":
        return true;
      case "false":
        return false;
      default:
        throw new Error(`Unable to parse boolean value "${A}"`);
    }
  }, "parseBoolean");
  var wZ6 = _2(A => {
    if (A === null || A === undefined) {
      return;
    }
    if (typeof A === "number") {
      if (A === 0 || A === 1) {
        G31.warn(_P1(`Expected boolean, got ${typeof A}: ${A}`));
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
        G31.warn(_P1(`Expected boolean, got ${typeof A}: ${A}`));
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
  var Q31 = _2(A => {
    if (A === null || A === undefined) {
      return;
    }
    if (typeof A === "string") {
      let B = parseFloat(A);
      if (!Number.isNaN(B)) {
        if (String(B) !== String(A)) {
          G31.warn(_P1(`Expected number but observed string: ${A}`));
        }
        return B;
      }
    }
    if (typeof A === "number") {
      return A;
    }
    throw new TypeError(`Expected number, got ${typeof A}: ${A}`);
  }, "expectNumber");
  var qZ6 = Math.ceil(3.4028234663852886e+38);
  var kP1 = _2(A => {
    let B = Q31(A);
    if (B !== undefined && !Number.isNaN(B) && B !== Infinity && B !== -Infinity) {
      if (Math.abs(B) > qZ6) {
        throw new TypeError(`Expected 32-bit float, got ${A}`);
      }
    }
    return B;
  }, "expectFloat32");
  var Z31 = _2(A => {
    if (A === null || A === undefined) {
      return;
    }
    if (Number.isInteger(A) && !Number.isNaN(A)) {
      return A;
    }
    throw new TypeError(`Expected integer, got ${typeof A}: ${A}`);
  }, "expectLong");
  var NZ6 = Z31;
  var CX0 = _2(A => wX0(A, 32), "expectInt32");
  var UX0 = _2(A => wX0(A, 16), "expectShort");
  var EX0 = _2(A => wX0(A, 8), "expectByte");
  var wX0 = _2((A, B) => {
    let Q = Z31(A);
    if (Q !== undefined && LZ6(Q, B) !== Q) {
      throw new TypeError(`Expected ${B}-bit integer, got ${A}`);
    }
    return Q;
  }, "expectSizedInt");
  var LZ6 = _2((A, B) => {
    switch (B) {
      case 32:
        return Int32Array.of(A)[0];
      case 16:
        return Int16Array.of(A)[0];
      case 8:
        return Int8Array.of(A)[0];
    }
  }, "castInt");
  var MZ6 = _2((A, B) => {
    if (A === null || A === undefined) {
      if (B) {
        throw new TypeError(`Expected a non-null value for ${B}`);
      }
      throw new TypeError("Expected a non-null value");
    }
    return A;
  }, "expectNonNull");
  var lf2 = _2(A => {
    if (A === null || A === undefined) {
      return;
    }
    if (typeof A === "object" && !Array.isArray(A)) {
      return A;
    }
    let B = Array.isArray(A) ? "array" : typeof A;
    throw new TypeError(`Expected object, got ${B}: ${A}`);
  }, "expectObject");
  var OZ6 = _2(A => {
    if (A === null || A === undefined) {
      return;
    }
    if (typeof A === "string") {
      return A;
    }
    if (["boolean", "number", "bigint"].includes(typeof A)) {
      G31.warn(_P1(`Expected string, got ${typeof A}: ${A}`));
      return String(A);
    }
    throw new TypeError(`Expected string, got ${typeof A}: ${A}`);
  }, "expectString");
  var RZ6 = _2(A => {
    if (A === null || A === undefined) {
      return;
    }
    let B = lf2(A);
    let Q = Object.entries(B).filter(([, Z]) => Z != null).map(([Z]) => Z);
    if (Q.length === 0) {
      throw new TypeError("Unions must have exactly one non-null member. None were found.");
    }
    if (Q.length > 1) {
      throw new TypeError(`Unions must have exactly one non-null member. Keys ${Q} were not null.`);
    }
    return B;
  }, "expectUnion");
  var qX0 = _2(A => {
    if (typeof A == "string") {
      return Q31(Kt(A));
    }
    return Q31(A);
  }, "strictParseDouble");
  var TZ6 = qX0;
  var pf2 = _2(A => {
    if (typeof A == "string") {
      return kP1(Kt(A));
    }
    return kP1(A);
  }, "strictParseFloat32");
  var PZ6 = /(-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?)|(-?Infinity)|(NaN)/g;
  var Kt = _2(A => {
    let B = A.match(PZ6);
    if (B === null || B[0].length !== A.length) {
      throw new TypeError("Expected real number, got implicit NaN");
    }
    return parseFloat(A);
  }, "parseNumber");
  var NX0 = _2(A => {
    if (typeof A == "string") {
      return if2(A);
    }
    return Q31(A);
  }, "limitedParseDouble");
  var SZ6 = NX0;
  var jZ6 = NX0;
  var yZ6 = _2(A => {
    if (typeof A == "string") {
      return if2(A);
    }
    return kP1(A);
  }, "limitedParseFloat32");
  var if2 = _2(A => {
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
  var nf2 = _2(A => {
    if (typeof A === "string") {
      return Z31(Kt(A));
    }
    return Z31(A);
  }, "strictParseLong");
  var kZ6 = nf2;
  var _Z6 = _2(A => {
    if (typeof A === "string") {
      return CX0(Kt(A));
    }
    return CX0(A);
  }, "strictParseInt32");
  var Ft = _2(A => {
    if (typeof A === "string") {
      return UX0(Kt(A));
    }
    return UX0(A);
  }, "strictParseShort");
  var af2 = _2(A => {
    if (typeof A === "string") {
      return EX0(Kt(A));
    }
    return EX0(A);
  }, "strictParseByte");
  var _P1 = _2(A => {
    return String(new TypeError(A).stack || A).split(`
`).slice(0, 5).filter(B => !B.includes("stackTraceWarning")).join(`
`);
  }, "stackTraceWarning");
  var G31 = {
    warn: console.warn
  };
  var xZ6 = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"];
  var LX0 = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];
  function sf2(A) {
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
    return `${xZ6[Z]}, ${J} ${LX0[Q]} ${B} ${X}:${F}:${V} GMT`;
  }
  _2(sf2, "dateToUtcString");
  var vZ6 = new RegExp(/^(\d{4})-(\d{2})-(\d{2})[tT](\d{2}):(\d{2}):(\d{2})(?:\.(\d+))?[zZ]$/);
  var bZ6 = _2(A => {
    if (A === null || A === undefined) {
      return;
    }
    if (typeof A !== "string") {
      throw new TypeError("RFC-3339 date-times must be expressed as strings");
    }
    let B = vZ6.exec(A);
    if (!B) {
      throw new TypeError("Invalid RFC-3339 date-time value");
    }
    let [Q, Z, G, Y, I, W, J, X] = B;
    let F = Ft(Vt(Z));
    let V = sL(G, "month", 1, 12);
    let K = sL(Y, "day", 1, 31);
    return B31(F, V, K, {
      hours: I,
      minutes: W,
      seconds: J,
      fractionalMilliseconds: X
    });
  }, "parseRfc3339DateTime");
  var fZ6 = new RegExp(/^(\d{4})-(\d{2})-(\d{2})[tT](\d{2}):(\d{2}):(\d{2})(?:\.(\d+))?(([-+]\d{2}\:\d{2})|[zZ])$/);
  var hZ6 = _2(A => {
    if (A === null || A === undefined) {
      return;
    }
    if (typeof A !== "string") {
      throw new TypeError("RFC-3339 date-times must be expressed as strings");
    }
    let B = fZ6.exec(A);
    if (!B) {
      throw new TypeError("Invalid RFC-3339 date-time value");
    }
    let [Q, Z, G, Y, I, W, J, X, F] = B;
    let V = Ft(Vt(Z));
    let K = sL(G, "month", 1, 12);
    let H = sL(Y, "day", 1, 31);
    let z = B31(V, K, H, {
      hours: I,
      minutes: W,
      seconds: J,
      fractionalMilliseconds: X
    });
    if (F.toUpperCase() != "Z") {
      z.setTime(z.getTime() - oZ6(F));
    }
    return z;
  }, "parseRfc3339DateTimeWithOffset");
  var gZ6 = new RegExp(/^(?:Mon|Tue|Wed|Thu|Fri|Sat|Sun), (\d{2}) (Jan|Feb|Mar|Apr|May|Jun|Jul|Aug|Sep|Oct|Nov|Dec) (\d{4}) (\d{1,2}):(\d{2}):(\d{2})(?:\.(\d+))? GMT$/);
  var uZ6 = new RegExp(/^(?:Monday|Tuesday|Wednesday|Thursday|Friday|Saturday|Sunday), (\d{2})-(Jan|Feb|Mar|Apr|May|Jun|Jul|Aug|Sep|Oct|Nov|Dec)-(\d{2}) (\d{1,2}):(\d{2}):(\d{2})(?:\.(\d+))? GMT$/);
  var mZ6 = new RegExp(/^(?:Mon|Tue|Wed|Thu|Fri|Sat|Sun) (Jan|Feb|Mar|Apr|May|Jun|Jul|Aug|Sep|Oct|Nov|Dec) ( [1-9]|\d{2}) (\d{1,2}):(\d{2}):(\d{2})(?:\.(\d+))? (\d{4})$/);
  var dZ6 = _2(A => {
    if (A === null || A === undefined) {
      return;
    }
    if (typeof A !== "string") {
      throw new TypeError("RFC-7231 date-times must be expressed as strings");
    }
    let B = gZ6.exec(A);
    if (B) {
      let [Q, Z, G, Y, I, W, J, X] = B;
      return B31(Ft(Vt(Y)), zX0(G), sL(Z, "day", 1, 31), {
        hours: I,
        minutes: W,
        seconds: J,
        fractionalMilliseconds: X
      });
    }
    B = uZ6.exec(A);
    if (B) {
      let [Q, Z, G, Y, I, W, J, X] = B;
      return iZ6(B31(lZ6(Y), zX0(G), sL(Z, "day", 1, 31), {
        hours: I,
        minutes: W,
        seconds: J,
        fractionalMilliseconds: X
      }));
    }
    B = mZ6.exec(A);
    if (B) {
      let [Q, Z, G, Y, I, W, J, X] = B;
      return B31(Ft(Vt(X)), zX0(Z), sL(G.trimLeft(), "day", 1, 31), {
        hours: Y,
        minutes: I,
        seconds: W,
        fractionalMilliseconds: J
      });
    }
    throw new TypeError("Invalid RFC-7231 date-time value");
  }, "parseRfc7231DateTime");
  var cZ6 = _2(A => {
    if (A === null || A === undefined) {
      return;
    }
    let B;
    if (typeof A === "number") {
      B = A;
    } else if (typeof A === "string") {
      B = qX0(A);
    } else {
      throw new TypeError("Epoch timestamps must be expressed as floating point numbers or their string representation");
    }
    if (Number.isNaN(B) || B === Infinity || B === -Infinity) {
      throw new TypeError("Epoch timestamps must be valid, non-Infinite, non-NaN numerics");
    }
    return new Date(Math.round(B * 1000));
  }, "parseEpochTimestamp");
  var B31 = _2((A, B, Q, Z) => {
    let G = B - 1;
    aZ6(A, G, Q);
    return new Date(Date.UTC(A, G, Q, sL(Z.hours, "hour", 0, 23), sL(Z.minutes, "minute", 0, 59), sL(Z.seconds, "seconds", 0, 60), rZ6(Z.fractionalMilliseconds)));
  }, "buildDate");
  var lZ6 = _2(A => {
    let B = new Date().getUTCFullYear();
    let Q = Math.floor(B / 100) * 100 + Ft(Vt(A));
    if (Q < B) {
      return Q + 100;
    }
    return Q;
  }, "parseTwoDigitYear");
  var pZ6 = 1576800000000;
  var iZ6 = _2(A => {
    if (A.getTime() - new Date().getTime() > pZ6) {
      return new Date(Date.UTC(A.getUTCFullYear() - 100, A.getUTCMonth(), A.getUTCDate(), A.getUTCHours(), A.getUTCMinutes(), A.getUTCSeconds(), A.getUTCMilliseconds()));
    }
    return A;
  }, "adjustRfc850Year");
  var zX0 = _2(A => {
    let B = LX0.indexOf(A);
    if (B < 0) {
      throw new TypeError(`Invalid month: ${A}`);
    }
    return B + 1;
  }, "parseMonthByShortName");
  var nZ6 = [31, 28, 31, 30, 31, 30, 31, 31, 30, 31, 30, 31];
  var aZ6 = _2((A, B, Q) => {
    let Z = nZ6[B];
    if (B === 1 && sZ6(A)) {
      Z = 29;
    }
    if (Q > Z) {
      throw new TypeError(`Invalid day for ${LX0[B]} in ${A}: ${Q}`);
    }
  }, "validateDayOfMonth");
  var sZ6 = _2(A => {
    return A % 4 === 0 && (A % 100 !== 0 || A % 400 === 0);
  }, "isLeapYear");
  var sL = _2((A, B, Q, Z) => {
    let G = af2(Vt(A));
    if (G < Q || G > Z) {
      throw new TypeError(`${B} must be between ${Q} and ${Z}, inclusive`);
    }
    return G;
  }, "parseDateValue");
  var rZ6 = _2(A => {
    if (A === null || A === undefined) {
      return 0;
    }
    return pf2("0." + A) * 1000;
  }, "parseMilliseconds");
  var oZ6 = _2(A => {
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
  var Vt = _2(A => {
    let B = 0;
    while (B < A.length - 1 && A.charAt(B) === "0") {
      B++;
    }
    if (B === 0) {
      return A;
    }
    return A.slice(B);
  }, "stripLeadingZeroes");
  var rf2 = class A extends Error {
    constructor(B) {
      super(B.message);
      Object.setPrototypeOf(this, A.prototype);
      this.name = B.name;
      this.$fault = B.$fault;
      this.$metadata = B.$metadata;
    }
  };
  _2(rf2, "ServiceException");
  var tZ6 = rf2;
  var of2 = _2((A, B = {}) => {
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
  var tf2 = _2(({
    output: A,
    parsedBody: B,
    exceptionCtor: Q,
    errorCode: Z
  }) => {
    let G = AG6(A);
    let Y = G.httpStatusCode ? G.httpStatusCode + "" : undefined;
    let I = new Q({
      name: (B == null ? undefined : B.code) || (B == null ? undefined : B.Code) || Z || Y || "UnknownError",
      $fault: "client",
      $metadata: G
    });
    throw of2(I, B);
  }, "throwDefaultError");
  var eZ6 = _2(A => {
    return ({
      output: B,
      parsedBody: Q,
      errorCode: Z
    }) => {
      tf2({
        output: B,
        parsedBody: Q,
        exceptionCtor: A,
        errorCode: Z
      });
    };
  }, "withBaseException");
  var AG6 = _2(A => ({
    httpStatusCode: A.statusCode,
    requestId: A.headers["x-amzn-requestid"] ?? A.headers["x-amzn-request-id"] ?? A.headers["x-amz-request-id"],
    extendedRequestId: A.headers["x-amz-id-2"],
    cfId: A.headers["x-amz-cf-id"]
  }), "deserializeMetadata");
  var BG6 = _2(A => {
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
  var bf2 = false;
  var QG6 = _2(A => {
    if (A && !bf2 && parseInt(A.substring(1, A.indexOf("."))) < 14) {
      bf2 = true;
    }
  }, "emitWarningIfUnsupportedVersion");
  var ZG6 = _2(A => {
    let B = [];
    for (let Q in DX0.AlgorithmId) {
      let Z = DX0.AlgorithmId[Q];
      if (A[Z] === undefined) {
        continue;
      }
      B.push({
        algorithmId: () => Z,
        checksumConstructor: () => A[Z]
      });
    }
    return {
      _checksumAlgorithms: B,
      addChecksumAlgorithm(Q) {
        this._checksumAlgorithms.push(Q);
      },
      checksumAlgorithms() {
        return this._checksumAlgorithms;
      }
    };
  }, "getChecksumConfiguration");
  var GG6 = _2(A => {
    let B = {};
    A.checksumAlgorithms().forEach(Q => {
      B[Q.algorithmId()] = Q.checksumConstructor();
    });
    return B;
  }, "resolveChecksumRuntimeConfig");
  var YG6 = _2(A => {
    let B = A.retryStrategy;
    return {
      setRetryStrategy(Q) {
        B = Q;
      },
      retryStrategy() {
        return B;
      }
    };
  }, "getRetryConfiguration");
  var IG6 = _2(A => {
    let B = {};
    B.retryStrategy = A.retryStrategy();
    return B;
  }, "resolveRetryRuntimeConfig");
  var ef2 = _2(A => {
    return {
      ...ZG6(A),
      ...YG6(A)
    };
  }, "getDefaultExtensionConfiguration");
  var WG6 = ef2;
  var JG6 = _2(A => {
    return {
      ...GG6(A),
      ...IG6(A)
    };
  }, "resolveDefaultRuntimeConfig");
  function xP1(A) {
    return encodeURIComponent(A).replace(/[!'()*]/g, function (B) {
      return "%" + B.charCodeAt(0).toString(16).toUpperCase();
    });
  }
  _2(xP1, "extendedEncodeURIComponent");
  var XG6 = _2(A => Array.isArray(A) ? A : [A], "getArrayIfSingleItem");
  var Ah2 = _2(A => {
    for (let Q in A) {
      if (A.hasOwnProperty(Q) && A[Q]["#text"] !== undefined) {
        A[Q] = A[Q]["#text"];
      } else if (typeof A[Q] === "object" && A[Q] !== null) {
        A[Q] = Ah2(A[Q]);
      }
    }
    return A;
  }, "getValueFromTextNode");
  var Y31 = _2(function () {
    let A = Object.getPrototypeOf(this).constructor;
    let Q = new (Function.bind.apply(String, [null, ...arguments]))();
    Object.setPrototypeOf(Q, A.prototype);
    return Q;
  }, "StringWrapper");
  Y31.prototype = Object.create(String.prototype, {
    constructor: {
      value: Y31,
      enumerable: false,
      writable: true,
      configurable: true
    }
  });
  Object.setPrototypeOf(Y31, String);
  var Bh2 = class A extends Y31 {
    deserializeJSON() {
      return JSON.parse(super.toString());
    }
    toJSON() {
      return super.toString();
    }
    static fromObject(B) {
      if (B instanceof A) {
        return B;
      } else if (B instanceof String || typeof B === "string") {
        return new A(B);
      }
      return new A(JSON.stringify(B));
    }
  };
  _2(Bh2, "LazyJsonString");
  var FG6 = Bh2;
  function MX0(A, B, Q) {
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
        return HG6(Z, G, Y);
      } else {
        Y = B;
      }
    }
    for (let I of Object.keys(Y)) {
      if (!Array.isArray(Y[I])) {
        Z[I] = Y[I];
        continue;
      }
      Qh2(Z, null, Y, I);
    }
    return Z;
  }
  _2(MX0, "map");
  var VG6 = _2(A => {
    let B = {};
    for (let [Q, Z] of Object.entries(A || {})) {
      B[Q] = [, Z];
    }
    return B;
  }, "convertMap");
  var KG6 = _2((A, B) => {
    let Q = {};
    for (let Z in B) {
      Qh2(Q, A, B, Z);
    }
    return Q;
  }, "take");
  var HG6 = _2((A, B, Q) => {
    return MX0(A, Object.entries(Q).reduce((Z, [G, Y]) => {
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
  var Qh2 = _2((A, B, Q, Z) => {
    if (B !== null) {
      let I = Q[Z];
      if (typeof I === "function") {
        I = [, I];
      }
      let [W = zG6, J = DG6, X = Z] = I;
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
  var zG6 = _2(A => A != null, "nonNullish");
  var DG6 = _2(A => A, "pass");
  var CG6 = _2((A, B, Q, Z, G, Y) => {
    if (B != null && B[Q] !== undefined) {
      let I = Z();
      if (I.length <= 0) {
        throw new Error("Empty value provided for input HTTP label: " + Q + ".");
      }
      A = A.replace(G, Y ? I.split("/").map(W => xP1(W)).join("/") : xP1(I));
    } else {
      throw new Error("No value provided for input HTTP label: " + Q + ".");
    }
    return A;
  }, "resolvedPath");
  var UG6 = _2(A => {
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
  var $X0 = _2(A => {
    if (A == null) {
      return {};
    }
    if (Array.isArray(A)) {
      return A.filter(B => B != null).map($X0);
    }
    if (typeof A === "object") {
      let B = {};
      for (let Q of Object.keys(A)) {
        if (A[Q] == null) {
          continue;
        }
        B[Q] = $X0(A[Q]);
      }
      return B;
    }
    return A;
  }, "_json");
  function Zh2(A, B, Q) {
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
  _2(Zh2, "splitEvery");
}