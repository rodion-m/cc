(BU8, mhA) => {
  var {
    defineProperty: bE1,
    getOwnPropertyDescriptor: Rn9,
    getOwnPropertyNames: Tn9
  } = Object;
  var Pn9 = Object.prototype.hasOwnProperty;
  var j2 = (A, B) => bE1(A, "name", {
    value: B,
    configurable: true
  });
  var Sn9 = (A, B) => {
    for (var Q in B) {
      bE1(A, Q, {
        get: B[Q],
        enumerable: true
      });
    }
  };
  var jn9 = (A, B, Q, Z) => {
    if (B && typeof B === "object" || typeof B === "function") {
      for (let G of Tn9(B)) {
        if (!Pn9.call(A, G) && G !== Q) {
          bE1(A, G, {
            get: () => B[G],
            enumerable: !(Z = Rn9(B, G)) || Z.enumerable
          });
        }
      }
    }
    return A;
  };
  var yn9 = A => jn9(bE1({}, "__esModule", {
    value: true
  }), A);
  var OhA = {};
  Sn9(OhA, {
    Client: () => kn9,
    Command: () => ThA,
    LazyJsonString: () => lh,
    NoOpLogger: () => Pa9,
    SENSITIVE_STRING: () => xn9,
    ServiceException: () => Da9,
    _json: () => F20,
    collectBody: () => G20.collectBody,
    convertMap: () => Sa9,
    createAggregatedClient: () => vn9,
    dateToUtcString: () => _hA,
    decorateServiceException: () => xhA,
    emitWarningIfUnsupportedVersion: () => $a9,
    expectBoolean: () => fn9,
    expectByte: () => X20,
    expectFloat32: () => xE1,
    expectInt: () => gn9,
    expectInt32: () => W20,
    expectLong: () => C41,
    expectNonNull: () => mn9,
    expectNumber: () => D41,
    expectObject: () => PhA,
    expectShort: () => J20,
    expectString: () => dn9,
    expectUnion: () => cn9,
    extendedEncodeURIComponent: () => G20.extendedEncodeURIComponent,
    getArrayIfSingleItem: () => Ra9,
    getDefaultClientConfiguration: () => Ma9,
    getDefaultExtensionConfiguration: () => bhA,
    getValueFromTextNode: () => fhA,
    handleFloat: () => in9,
    isSerializableHeaderValue: () => Ta9,
    limitedParseDouble: () => H20,
    limitedParseFloat: () => nn9,
    limitedParseFloat32: () => an9,
    loadConfigsForDefaultMode: () => Ea9,
    logger: () => U41,
    map: () => D20,
    parseBoolean: () => bn9,
    parseEpochTimestamp: () => Ia9,
    parseRfc3339DateTime: () => en9,
    parseRfc3339DateTimeWithOffset: () => Ba9,
    parseRfc7231DateTime: () => Ya9,
    quoteHeader: () => ghA,
    resolveDefaultRuntimeConfig: () => Oa9,
    resolvedPath: () => G20.resolvedPath,
    serializeDateTime: () => va9,
    serializeFloat: () => xa9,
    splitEvery: () => uhA,
    splitHeader: () => ba9,
    strictParseByte: () => khA,
    strictParseDouble: () => K20,
    strictParseFloat: () => ln9,
    strictParseFloat32: () => ShA,
    strictParseInt: () => sn9,
    strictParseInt32: () => rn9,
    strictParseLong: () => yhA,
    strictParseShort: () => sn,
    take: () => ja9,
    throwDefaultError: () => vhA,
    withBaseException: () => Ca9
  });
  mhA.exports = yn9(OhA);
  var RhA = _$();
  var kn9 = class {
    constructor(A) {
      this.config = A;
      this.middlewareStack = RhA.constructStack();
    }
    static {
      j2(this, "Client");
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
  var G20 = j6();
  var I20 = lA0();
  var ThA = class {
    constructor() {
      this.middlewareStack = RhA.constructStack();
    }
    static {
      j2(this, "Command");
    }
    static classBuilder() {
      return new _n9();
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
        [I20.SMITHY_CONTEXT_KEY]: {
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
  var _n9 = class {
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
      j2(this, "ClassBuilder");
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
      return B = class extends ThA {
        constructor(...[Q]) {
          super();
          this.serialize = A._serializer;
          this.deserialize = A._deserializer;
          this.input = Q ?? {};
          A._init(this);
        }
        static {
          j2(this, "CommandRef");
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
  var xn9 = "***SensitiveInformation***";
  var vn9 = j2((A, B) => {
    for (let Q of Object.keys(A)) {
      let Z = A[Q];
      let G = j2(async function (I, W, J) {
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
  var bn9 = j2(A => {
    switch (A) {
      case "true":
        return true;
      case "false":
        return false;
      default:
        throw new Error(`Unable to parse boolean value "${A}"`);
    }
  }, "parseBoolean");
  var fn9 = j2(A => {
    if (A === null || A === undefined) {
      return;
    }
    if (typeof A === "number") {
      if (A === 0 || A === 1) {
        U41.warn(vE1(`Expected boolean, got ${typeof A}: ${A}`));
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
        U41.warn(vE1(`Expected boolean, got ${typeof A}: ${A}`));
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
  var D41 = j2(A => {
    if (A === null || A === undefined) {
      return;
    }
    if (typeof A === "string") {
      let B = parseFloat(A);
      if (!Number.isNaN(B)) {
        if (String(B) !== String(A)) {
          U41.warn(vE1(`Expected number but observed string: ${A}`));
        }
        return B;
      }
    }
    if (typeof A === "number") {
      return A;
    }
    throw new TypeError(`Expected number, got ${typeof A}: ${A}`);
  }, "expectNumber");
  var hn9 = Math.ceil(3.4028234663852886e+38);
  var xE1 = j2(A => {
    let B = D41(A);
    if (B !== undefined && !Number.isNaN(B) && B !== Infinity && B !== -Infinity) {
      if (Math.abs(B) > hn9) {
        throw new TypeError(`Expected 32-bit float, got ${A}`);
      }
    }
    return B;
  }, "expectFloat32");
  var C41 = j2(A => {
    if (A === null || A === undefined) {
      return;
    }
    if (Number.isInteger(A) && !Number.isNaN(A)) {
      return A;
    }
    throw new TypeError(`Expected integer, got ${typeof A}: ${A}`);
  }, "expectLong");
  var gn9 = C41;
  var W20 = j2(A => V20(A, 32), "expectInt32");
  var J20 = j2(A => V20(A, 16), "expectShort");
  var X20 = j2(A => V20(A, 8), "expectByte");
  var V20 = j2((A, B) => {
    let Q = C41(A);
    if (Q !== undefined && un9(Q, B) !== Q) {
      throw new TypeError(`Expected ${B}-bit integer, got ${A}`);
    }
    return Q;
  }, "expectSizedInt");
  var un9 = j2((A, B) => {
    switch (B) {
      case 32:
        return Int32Array.of(A)[0];
      case 16:
        return Int16Array.of(A)[0];
      case 8:
        return Int8Array.of(A)[0];
    }
  }, "castInt");
  var mn9 = j2((A, B) => {
    if (A === null || A === undefined) {
      if (B) {
        throw new TypeError(`Expected a non-null value for ${B}`);
      }
      throw new TypeError("Expected a non-null value");
    }
    return A;
  }, "expectNonNull");
  var PhA = j2(A => {
    if (A === null || A === undefined) {
      return;
    }
    if (typeof A === "object" && !Array.isArray(A)) {
      return A;
    }
    let B = Array.isArray(A) ? "array" : typeof A;
    throw new TypeError(`Expected object, got ${B}: ${A}`);
  }, "expectObject");
  var dn9 = j2(A => {
    if (A === null || A === undefined) {
      return;
    }
    if (typeof A === "string") {
      return A;
    }
    if (["boolean", "number", "bigint"].includes(typeof A)) {
      U41.warn(vE1(`Expected string, got ${typeof A}: ${A}`));
      return String(A);
    }
    throw new TypeError(`Expected string, got ${typeof A}: ${A}`);
  }, "expectString");
  var cn9 = j2(A => {
    if (A === null || A === undefined) {
      return;
    }
    let B = PhA(A);
    let Q = Object.entries(B).filter(([, Z]) => Z != null).map(([Z]) => Z);
    if (Q.length === 0) {
      throw new TypeError("Unions must have exactly one non-null member. None were found.");
    }
    if (Q.length > 1) {
      throw new TypeError(`Unions must have exactly one non-null member. Keys ${Q} were not null.`);
    }
    return B;
  }, "expectUnion");
  var K20 = j2(A => {
    if (typeof A == "string") {
      return D41(on(A));
    }
    return D41(A);
  }, "strictParseDouble");
  var ln9 = K20;
  var ShA = j2(A => {
    if (typeof A == "string") {
      return xE1(on(A));
    }
    return xE1(A);
  }, "strictParseFloat32");
  var pn9 = /(-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?)|(-?Infinity)|(NaN)/g;
  var on = j2(A => {
    let B = A.match(pn9);
    if (B === null || B[0].length !== A.length) {
      throw new TypeError("Expected real number, got implicit NaN");
    }
    return parseFloat(A);
  }, "parseNumber");
  var H20 = j2(A => {
    if (typeof A == "string") {
      return jhA(A);
    }
    return D41(A);
  }, "limitedParseDouble");
  var in9 = H20;
  var nn9 = H20;
  var an9 = j2(A => {
    if (typeof A == "string") {
      return jhA(A);
    }
    return xE1(A);
  }, "limitedParseFloat32");
  var jhA = j2(A => {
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
  var yhA = j2(A => {
    if (typeof A === "string") {
      return C41(on(A));
    }
    return C41(A);
  }, "strictParseLong");
  var sn9 = yhA;
  var rn9 = j2(A => {
    if (typeof A === "string") {
      return W20(on(A));
    }
    return W20(A);
  }, "strictParseInt32");
  var sn = j2(A => {
    if (typeof A === "string") {
      return J20(on(A));
    }
    return J20(A);
  }, "strictParseShort");
  var khA = j2(A => {
    if (typeof A === "string") {
      return X20(on(A));
    }
    return X20(A);
  }, "strictParseByte");
  var vE1 = j2(A => {
    return String(new TypeError(A).stack || A).split(`
`).slice(0, 5).filter(B => !B.includes("stackTraceWarning")).join(`
`);
  }, "stackTraceWarning");
  var U41 = {
    warn: console.warn
  };
  var on9 = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"];
  var z20 = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];
  function _hA(A) {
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
    return `${on9[Z]}, ${J} ${z20[Q]} ${B} ${X}:${F}:${V} GMT`;
  }
  j2(_hA, "dateToUtcString");
  var tn9 = new RegExp(/^(\d{4})-(\d{2})-(\d{2})[tT](\d{2}):(\d{2}):(\d{2})(?:\.(\d+))?[zZ]$/);
  var en9 = j2(A => {
    if (A === null || A === undefined) {
      return;
    }
    if (typeof A !== "string") {
      throw new TypeError("RFC-3339 date-times must be expressed as strings");
    }
    let B = tn9.exec(A);
    if (!B) {
      throw new TypeError("Invalid RFC-3339 date-time value");
    }
    let [Q, Z, G, Y, I, W, J, X] = B;
    let F = sn(rn(Z));
    let V = dN(G, "month", 1, 12);
    let K = dN(Y, "day", 1, 31);
    return z41(F, V, K, {
      hours: I,
      minutes: W,
      seconds: J,
      fractionalMilliseconds: X
    });
  }, "parseRfc3339DateTime");
  var Aa9 = new RegExp(/^(\d{4})-(\d{2})-(\d{2})[tT](\d{2}):(\d{2}):(\d{2})(?:\.(\d+))?(([-+]\d{2}\:\d{2})|[zZ])$/);
  var Ba9 = j2(A => {
    if (A === null || A === undefined) {
      return;
    }
    if (typeof A !== "string") {
      throw new TypeError("RFC-3339 date-times must be expressed as strings");
    }
    let B = Aa9.exec(A);
    if (!B) {
      throw new TypeError("Invalid RFC-3339 date-time value");
    }
    let [Q, Z, G, Y, I, W, J, X, F] = B;
    let V = sn(rn(Z));
    let K = dN(G, "month", 1, 12);
    let H = dN(Y, "day", 1, 31);
    let z = z41(V, K, H, {
      hours: I,
      minutes: W,
      seconds: J,
      fractionalMilliseconds: X
    });
    if (F.toUpperCase() != "Z") {
      z.setTime(z.getTime() - za9(F));
    }
    return z;
  }, "parseRfc3339DateTimeWithOffset");
  var Qa9 = new RegExp(/^(?:Mon|Tue|Wed|Thu|Fri|Sat|Sun), (\d{2}) (Jan|Feb|Mar|Apr|May|Jun|Jul|Aug|Sep|Oct|Nov|Dec) (\d{4}) (\d{1,2}):(\d{2}):(\d{2})(?:\.(\d+))? GMT$/);
  var Za9 = new RegExp(/^(?:Monday|Tuesday|Wednesday|Thursday|Friday|Saturday|Sunday), (\d{2})-(Jan|Feb|Mar|Apr|May|Jun|Jul|Aug|Sep|Oct|Nov|Dec)-(\d{2}) (\d{1,2}):(\d{2}):(\d{2})(?:\.(\d+))? GMT$/);
  var Ga9 = new RegExp(/^(?:Mon|Tue|Wed|Thu|Fri|Sat|Sun) (Jan|Feb|Mar|Apr|May|Jun|Jul|Aug|Sep|Oct|Nov|Dec) ( [1-9]|\d{2}) (\d{1,2}):(\d{2}):(\d{2})(?:\.(\d+))? (\d{4})$/);
  var Ya9 = j2(A => {
    if (A === null || A === undefined) {
      return;
    }
    if (typeof A !== "string") {
      throw new TypeError("RFC-7231 date-times must be expressed as strings");
    }
    let B = Qa9.exec(A);
    if (B) {
      let [Q, Z, G, Y, I, W, J, X] = B;
      return z41(sn(rn(Y)), Y20(G), dN(Z, "day", 1, 31), {
        hours: I,
        minutes: W,
        seconds: J,
        fractionalMilliseconds: X
      });
    }
    B = Za9.exec(A);
    if (B) {
      let [Q, Z, G, Y, I, W, J, X] = B;
      return Xa9(z41(Wa9(Y), Y20(G), dN(Z, "day", 1, 31), {
        hours: I,
        minutes: W,
        seconds: J,
        fractionalMilliseconds: X
      }));
    }
    B = Ga9.exec(A);
    if (B) {
      let [Q, Z, G, Y, I, W, J, X] = B;
      return z41(sn(rn(X)), Y20(Z), dN(G.trimLeft(), "day", 1, 31), {
        hours: Y,
        minutes: I,
        seconds: W,
        fractionalMilliseconds: J
      });
    }
    throw new TypeError("Invalid RFC-7231 date-time value");
  }, "parseRfc7231DateTime");
  var Ia9 = j2(A => {
    if (A === null || A === undefined) {
      return;
    }
    let B;
    if (typeof A === "number") {
      B = A;
    } else if (typeof A === "string") {
      B = K20(A);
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
  var z41 = j2((A, B, Q, Z) => {
    let G = B - 1;
    Va9(A, G, Q);
    return new Date(Date.UTC(A, G, Q, dN(Z.hours, "hour", 0, 23), dN(Z.minutes, "minute", 0, 59), dN(Z.seconds, "seconds", 0, 60), Ha9(Z.fractionalMilliseconds)));
  }, "buildDate");
  var Wa9 = j2(A => {
    let B = new Date().getUTCFullYear();
    let Q = Math.floor(B / 100) * 100 + sn(rn(A));
    if (Q < B) {
      return Q + 100;
    }
    return Q;
  }, "parseTwoDigitYear");
  var Ja9 = 1576800000000;
  var Xa9 = j2(A => {
    if (A.getTime() - new Date().getTime() > Ja9) {
      return new Date(Date.UTC(A.getUTCFullYear() - 100, A.getUTCMonth(), A.getUTCDate(), A.getUTCHours(), A.getUTCMinutes(), A.getUTCSeconds(), A.getUTCMilliseconds()));
    }
    return A;
  }, "adjustRfc850Year");
  var Y20 = j2(A => {
    let B = z20.indexOf(A);
    if (B < 0) {
      throw new TypeError(`Invalid month: ${A}`);
    }
    return B + 1;
  }, "parseMonthByShortName");
  var Fa9 = [31, 28, 31, 30, 31, 30, 31, 31, 30, 31, 30, 31];
  var Va9 = j2((A, B, Q) => {
    let Z = Fa9[B];
    if (B === 1 && Ka9(A)) {
      Z = 29;
    }
    if (Q > Z) {
      throw new TypeError(`Invalid day for ${z20[B]} in ${A}: ${Q}`);
    }
  }, "validateDayOfMonth");
  var Ka9 = j2(A => {
    return A % 4 === 0 && (A % 100 !== 0 || A % 400 === 0);
  }, "isLeapYear");
  var dN = j2((A, B, Q, Z) => {
    let G = khA(rn(A));
    if (G < Q || G > Z) {
      throw new TypeError(`${B} must be between ${Q} and ${Z}, inclusive`);
    }
    return G;
  }, "parseDateValue");
  var Ha9 = j2(A => {
    if (A === null || A === undefined) {
      return 0;
    }
    return ShA("0." + A) * 1000;
  }, "parseMilliseconds");
  var za9 = j2(A => {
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
  var rn = j2(A => {
    let B = 0;
    while (B < A.length - 1 && A.charAt(B) === "0") {
      B++;
    }
    if (B === 0) {
      return A;
    }
    return A.slice(B);
  }, "stripLeadingZeroes");
  var Da9 = class A extends Error {
    static {
      j2(this, "ServiceException");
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
  var xhA = j2((A, B = {}) => {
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
  var vhA = j2(({
    output: A,
    parsedBody: B,
    exceptionCtor: Q,
    errorCode: Z
  }) => {
    let G = Ua9(A);
    let Y = G.httpStatusCode ? G.httpStatusCode + "" : undefined;
    let I = new Q({
      name: B?.code || B?.Code || Z || Y || "UnknownError",
      $fault: "client",
      $metadata: G
    });
    throw xhA(I, B);
  }, "throwDefaultError");
  var Ca9 = j2(A => {
    return ({
      output: B,
      parsedBody: Q,
      errorCode: Z
    }) => {
      vhA({
        output: B,
        parsedBody: Q,
        exceptionCtor: A,
        errorCode: Z
      });
    };
  }, "withBaseException");
  var Ua9 = j2(A => ({
    httpStatusCode: A.statusCode,
    requestId: A.headers["x-amzn-requestid"] ?? A.headers["x-amzn-request-id"] ?? A.headers["x-amz-request-id"],
    extendedRequestId: A.headers["x-amz-id-2"],
    cfId: A.headers["x-amz-cf-id"]
  }), "deserializeMetadata");
  var Ea9 = j2(A => {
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
  var MhA = false;
  var $a9 = j2(A => {
    if (A && !MhA && parseInt(A.substring(1, A.indexOf("."))) < 16) {
      MhA = true;
    }
  }, "emitWarningIfUnsupportedVersion");
  var wa9 = j2(A => {
    let B = [];
    for (let Q in I20.AlgorithmId) {
      let Z = I20.AlgorithmId[Q];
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
  var qa9 = j2(A => {
    let B = {};
    A.checksumAlgorithms().forEach(Q => {
      B[Q.algorithmId()] = Q.checksumConstructor();
    });
    return B;
  }, "resolveChecksumRuntimeConfig");
  var Na9 = j2(A => {
    return {
      setRetryStrategy(B) {
        A.retryStrategy = B;
      },
      retryStrategy() {
        return A.retryStrategy;
      }
    };
  }, "getRetryConfiguration");
  var La9 = j2(A => {
    let B = {};
    B.retryStrategy = A.retryStrategy();
    return B;
  }, "resolveRetryRuntimeConfig");
  var bhA = j2(A => {
    return Object.assign(wa9(A), Na9(A));
  }, "getDefaultExtensionConfiguration");
  var Ma9 = bhA;
  var Oa9 = j2(A => {
    return Object.assign(qa9(A), La9(A));
  }, "resolveDefaultRuntimeConfig");
  var Ra9 = j2(A => Array.isArray(A) ? A : [A], "getArrayIfSingleItem");
  var fhA = j2(A => {
    for (let Q in A) {
      if (A.hasOwnProperty(Q) && A[Q]["#text"] !== undefined) {
        A[Q] = A[Q]["#text"];
      } else if (typeof A[Q] === "object" && A[Q] !== null) {
        A[Q] = fhA(A[Q]);
      }
    }
    return A;
  }, "getValueFromTextNode");
  var Ta9 = j2(A => {
    return A != null;
  }, "isSerializableHeaderValue");
  var lh = j2(function A(B) {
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
  lh.from = A => {
    if (A && typeof A === "object" && (A instanceof lh || "deserializeJSON" in A)) {
      return A;
    } else if (typeof A === "string" || Object.getPrototypeOf(A) === String.prototype) {
      return lh(String(A));
    }
    return lh(JSON.stringify(A));
  };
  lh.fromObject = lh.from;
  var Pa9 = class {
    static {
      j2(this, "NoOpLogger");
    }
    trace() {}
    debug() {}
    info() {}
    warn() {}
    error() {}
  };
  function D20(A, B, Q) {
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
        return ya9(Z, G, Y);
      } else {
        Y = B;
      }
    }
    for (let I of Object.keys(Y)) {
      if (!Array.isArray(Y[I])) {
        Z[I] = Y[I];
        continue;
      }
      hhA(Z, null, Y, I);
    }
    return Z;
  }
  j2(D20, "map");
  var Sa9 = j2(A => {
    let B = {};
    for (let [Q, Z] of Object.entries(A || {})) {
      B[Q] = [, Z];
    }
    return B;
  }, "convertMap");
  var ja9 = j2((A, B) => {
    let Q = {};
    for (let Z in B) {
      hhA(Q, A, B, Z);
    }
    return Q;
  }, "take");
  var ya9 = j2((A, B, Q) => {
    return D20(A, Object.entries(Q).reduce((Z, [G, Y]) => {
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
  var hhA = j2((A, B, Q, Z) => {
    if (B !== null) {
      let I = Q[Z];
      if (typeof I === "function") {
        I = [, I];
      }
      let [W = ka9, J = _a9, X = Z] = I;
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
  var ka9 = j2(A => A != null, "nonNullish");
  var _a9 = j2(A => A, "pass");
  function ghA(A) {
    if (A.includes(",") || A.includes("\"")) {
      A = `"${A.replace(/"/g, "\\\"")}"`;
    }
    return A;
  }
  j2(ghA, "quoteHeader");
  var xa9 = j2(A => {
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
  var va9 = j2(A => A.toISOString().replace(".000Z", "Z"), "serializeDateTime");
  var F20 = j2(A => {
    if (A == null) {
      return {};
    }
    if (Array.isArray(A)) {
      return A.filter(B => B != null).map(F20);
    }
    if (typeof A === "object") {
      let B = {};
      for (let Q of Object.keys(A)) {
        if (A[Q] == null) {
          continue;
        }
        B[Q] = F20(A[Q]);
      }
      return B;
    }
    return A;
  }, "_json");
  function uhA(A, B, Q) {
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
  j2(uhA, "splitEvery");
  var ba9 = j2(A => {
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