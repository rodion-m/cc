(ZV8, UCA) => {
  var {
    defineProperty: Dt1,
    getOwnPropertyDescriptor: IH9,
    getOwnPropertyNames: WH9
  } = Object;
  var JH9 = Object.prototype.hasOwnProperty;
  var XH9 = (A, B) => {
    for (var Q in B) {
      Dt1(A, Q, {
        get: B[Q],
        enumerable: true
      });
    }
  };
  var FH9 = (A, B, Q, Z) => {
    if (B && typeof B === "object" || typeof B === "function") {
      for (let G of WH9(B)) {
        if (!JH9.call(A, G) && G !== Q) {
          Dt1(A, G, {
            get: () => B[G],
            enumerable: !(Z = IH9(B, G)) || Z.enumerable
          });
        }
      }
    }
    return A;
  };
  var VH9 = A => FH9(Dt1({}, "__esModule", {
    value: true
  }), A);
  var FCA = {};
  XH9(FCA, {
    LazyJsonString: () => Rh,
    NumericValue: () => CCA,
    copyDocumentWithTransform: () => E91,
    dateToUtcString: () => SH9,
    expectBoolean: () => zH9,
    expectByte: () => zt1,
    expectFloat32: () => nD1,
    expectInt: () => CH9,
    expectInt32: () => Kt1,
    expectLong: () => q91,
    expectNonNull: () => EH9,
    expectNumber: () => w91,
    expectObject: () => VCA,
    expectShort: () => Ht1,
    expectString: () => $H9,
    expectUnion: () => wH9,
    handleFloat: () => LH9,
    limitedParseDouble: () => Et1,
    limitedParseFloat: () => MH9,
    limitedParseFloat32: () => OH9,
    logger: () => N91,
    nv: () => rH9,
    parseBoolean: () => HH9,
    parseEpochTimestamp: () => hH9,
    parseRfc3339DateTime: () => yH9,
    parseRfc3339DateTimeWithOffset: () => _H9,
    parseRfc7231DateTime: () => fH9,
    quoteHeader: () => nH9,
    splitEvery: () => aH9,
    splitHeader: () => sH9,
    strictParseByte: () => DCA,
    strictParseDouble: () => Ut1,
    strictParseFloat: () => qH9,
    strictParseFloat32: () => KCA,
    strictParseInt: () => RH9,
    strictParseInt32: () => TH9,
    strictParseLong: () => zCA,
    strictParseShort: () => Zn
  });
  UCA.exports = VH9(FCA);
  var KH9 = b9();
  var E91 = (A, B, Q = Z => Z) => {
    let Z = KH9.NormalizedSchema.of(B);
    switch (typeof A) {
      case "undefined":
      case "boolean":
      case "number":
      case "string":
      case "bigint":
      case "symbol":
        return Q(A, Z);
      case "function":
      case "object":
        if (A === null) {
          return Q(null, Z);
        }
        if (Array.isArray(A)) {
          let Y = new Array(A.length);
          let I = 0;
          for (let W of A) {
            Y[I++] = E91(W, Z.getValueSchema(), Q);
          }
          return Q(Y, Z);
        }
        if ("byteLength" in A) {
          let Y = new Uint8Array(A.byteLength);
          Y.set(A, 0);
          return Q(Y, Z);
        }
        if (A instanceof Date) {
          return Q(A, Z);
        }
        let G = {};
        if (Z.isMapSchema()) {
          for (let Y of Object.keys(A)) {
            G[Y] = E91(A[Y], Z.getValueSchema(), Q);
          }
        } else if (Z.isStructSchema()) {
          for (let [Y, I] of Z.structIterator()) {
            G[Y] = E91(A[Y], I, Q);
          }
        } else if (Z.isDocumentSchema()) {
          for (let Y of Object.keys(A)) {
            G[Y] = E91(A[Y], Z.getValueSchema(), Q);
          }
        }
        return Q(G, Z);
      default:
        return Q(A, Z);
    }
  };
  var HH9 = A => {
    switch (A) {
      case "true":
        return true;
      case "false":
        return false;
      default:
        throw new Error(`Unable to parse boolean value "${A}"`);
    }
  };
  var zH9 = A => {
    if (A === null || A === undefined) {
      return;
    }
    if (typeof A === "number") {
      if (A === 0 || A === 1) {
        N91.warn(aD1(`Expected boolean, got ${typeof A}: ${A}`));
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
        N91.warn(aD1(`Expected boolean, got ${typeof A}: ${A}`));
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
  };
  var w91 = A => {
    if (A === null || A === undefined) {
      return;
    }
    if (typeof A === "string") {
      let B = parseFloat(A);
      if (!Number.isNaN(B)) {
        if (String(B) !== String(A)) {
          N91.warn(aD1(`Expected number but observed string: ${A}`));
        }
        return B;
      }
    }
    if (typeof A === "number") {
      return A;
    }
    throw new TypeError(`Expected number, got ${typeof A}: ${A}`);
  };
  var DH9 = Math.ceil(3.4028234663852886e+38);
  var nD1 = A => {
    let B = w91(A);
    if (B !== undefined && !Number.isNaN(B) && B !== Infinity && B !== -Infinity) {
      if (Math.abs(B) > DH9) {
        throw new TypeError(`Expected 32-bit float, got ${A}`);
      }
    }
    return B;
  };
  var q91 = A => {
    if (A === null || A === undefined) {
      return;
    }
    if (Number.isInteger(A) && !Number.isNaN(A)) {
      return A;
    }
    throw new TypeError(`Expected integer, got ${typeof A}: ${A}`);
  };
  var CH9 = q91;
  var Kt1 = A => Ct1(A, 32);
  var Ht1 = A => Ct1(A, 16);
  var zt1 = A => Ct1(A, 8);
  var Ct1 = (A, B) => {
    let Q = q91(A);
    if (Q !== undefined && UH9(Q, B) !== Q) {
      throw new TypeError(`Expected ${B}-bit integer, got ${A}`);
    }
    return Q;
  };
  var UH9 = (A, B) => {
    switch (B) {
      case 32:
        return Int32Array.of(A)[0];
      case 16:
        return Int16Array.of(A)[0];
      case 8:
        return Int8Array.of(A)[0];
    }
  };
  var EH9 = (A, B) => {
    if (A === null || A === undefined) {
      if (B) {
        throw new TypeError(`Expected a non-null value for ${B}`);
      }
      throw new TypeError("Expected a non-null value");
    }
    return A;
  };
  var VCA = A => {
    if (A === null || A === undefined) {
      return;
    }
    if (typeof A === "object" && !Array.isArray(A)) {
      return A;
    }
    let B = Array.isArray(A) ? "array" : typeof A;
    throw new TypeError(`Expected object, got ${B}: ${A}`);
  };
  var $H9 = A => {
    if (A === null || A === undefined) {
      return;
    }
    if (typeof A === "string") {
      return A;
    }
    if (["boolean", "number", "bigint"].includes(typeof A)) {
      N91.warn(aD1(`Expected string, got ${typeof A}: ${A}`));
      return String(A);
    }
    throw new TypeError(`Expected string, got ${typeof A}: ${A}`);
  };
  var wH9 = A => {
    if (A === null || A === undefined) {
      return;
    }
    let B = VCA(A);
    let Q = Object.entries(B).filter(([, Z]) => Z != null).map(([Z]) => Z);
    if (Q.length === 0) {
      throw new TypeError("Unions must have exactly one non-null member. None were found.");
    }
    if (Q.length > 1) {
      throw new TypeError(`Unions must have exactly one non-null member. Keys ${Q} were not null.`);
    }
    return B;
  };
  var Ut1 = A => {
    if (typeof A == "string") {
      return w91(Yn(A));
    }
    return w91(A);
  };
  var qH9 = Ut1;
  var KCA = A => {
    if (typeof A == "string") {
      return nD1(Yn(A));
    }
    return nD1(A);
  };
  var NH9 = /(-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?)|(-?Infinity)|(NaN)/g;
  var Yn = A => {
    let B = A.match(NH9);
    if (B === null || B[0].length !== A.length) {
      throw new TypeError("Expected real number, got implicit NaN");
    }
    return parseFloat(A);
  };
  var Et1 = A => {
    if (typeof A == "string") {
      return HCA(A);
    }
    return w91(A);
  };
  var LH9 = Et1;
  var MH9 = Et1;
  var OH9 = A => {
    if (typeof A == "string") {
      return HCA(A);
    }
    return nD1(A);
  };
  var HCA = A => {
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
  };
  var zCA = A => {
    if (typeof A === "string") {
      return q91(Yn(A));
    }
    return q91(A);
  };
  var RH9 = zCA;
  var TH9 = A => {
    if (typeof A === "string") {
      return Kt1(Yn(A));
    }
    return Kt1(A);
  };
  var Zn = A => {
    if (typeof A === "string") {
      return Ht1(Yn(A));
    }
    return Ht1(A);
  };
  var DCA = A => {
    if (typeof A === "string") {
      return zt1(Yn(A));
    }
    return zt1(A);
  };
  var aD1 = A => {
    return String(new TypeError(A).stack || A).split(`
`).slice(0, 5).filter(B => !B.includes("stackTraceWarning")).join(`
`);
  };
  var N91 = {
    warn: console.warn
  };
  var PH9 = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"];
  var $t1 = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];
  function SH9(A) {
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
    return `${PH9[Z]}, ${J} ${$t1[Q]} ${B} ${X}:${F}:${V} GMT`;
  }
  var jH9 = new RegExp(/^(\d{4})-(\d{2})-(\d{2})[tT](\d{2}):(\d{2}):(\d{2})(?:\.(\d+))?[zZ]$/);
  var yH9 = A => {
    if (A === null || A === undefined) {
      return;
    }
    if (typeof A !== "string") {
      throw new TypeError("RFC-3339 date-times must be expressed as strings");
    }
    let B = jH9.exec(A);
    if (!B) {
      throw new TypeError("Invalid RFC-3339 date-time value");
    }
    let [Q, Z, G, Y, I, W, J, X] = B;
    let F = Zn(Gn(Z));
    let V = SN(G, "month", 1, 12);
    let K = SN(Y, "day", 1, 31);
    return $91(F, V, K, {
      hours: I,
      minutes: W,
      seconds: J,
      fractionalMilliseconds: X
    });
  };
  var kH9 = new RegExp(/^(\d{4})-(\d{2})-(\d{2})[tT](\d{2}):(\d{2}):(\d{2})(?:\.(\d+))?(([-+]\d{2}\:\d{2})|[zZ])$/);
  var _H9 = A => {
    if (A === null || A === undefined) {
      return;
    }
    if (typeof A !== "string") {
      throw new TypeError("RFC-3339 date-times must be expressed as strings");
    }
    let B = kH9.exec(A);
    if (!B) {
      throw new TypeError("Invalid RFC-3339 date-time value");
    }
    let [Q, Z, G, Y, I, W, J, X, F] = B;
    let V = Zn(Gn(Z));
    let K = SN(G, "month", 1, 12);
    let H = SN(Y, "day", 1, 31);
    let z = $91(V, K, H, {
      hours: I,
      minutes: W,
      seconds: J,
      fractionalMilliseconds: X
    });
    if (F.toUpperCase() != "Z") {
      z.setTime(z.getTime() - iH9(F));
    }
    return z;
  };
  var xH9 = new RegExp(/^(?:Mon|Tue|Wed|Thu|Fri|Sat|Sun), (\d{2}) (Jan|Feb|Mar|Apr|May|Jun|Jul|Aug|Sep|Oct|Nov|Dec) (\d{4}) (\d{1,2}):(\d{2}):(\d{2})(?:\.(\d+))? GMT$/);
  var vH9 = new RegExp(/^(?:Monday|Tuesday|Wednesday|Thursday|Friday|Saturday|Sunday), (\d{2})-(Jan|Feb|Mar|Apr|May|Jun|Jul|Aug|Sep|Oct|Nov|Dec)-(\d{2}) (\d{1,2}):(\d{2}):(\d{2})(?:\.(\d+))? GMT$/);
  var bH9 = new RegExp(/^(?:Mon|Tue|Wed|Thu|Fri|Sat|Sun) (Jan|Feb|Mar|Apr|May|Jun|Jul|Aug|Sep|Oct|Nov|Dec) ( [1-9]|\d{2}) (\d{1,2}):(\d{2}):(\d{2})(?:\.(\d+))? (\d{4})$/);
  var fH9 = A => {
    if (A === null || A === undefined) {
      return;
    }
    if (typeof A !== "string") {
      throw new TypeError("RFC-7231 date-times must be expressed as strings");
    }
    let B = xH9.exec(A);
    if (B) {
      let [Q, Z, G, Y, I, W, J, X] = B;
      return $91(Zn(Gn(Y)), Vt1(G), SN(Z, "day", 1, 31), {
        hours: I,
        minutes: W,
        seconds: J,
        fractionalMilliseconds: X
      });
    }
    B = vH9.exec(A);
    if (B) {
      let [Q, Z, G, Y, I, W, J, X] = B;
      return mH9($91(gH9(Y), Vt1(G), SN(Z, "day", 1, 31), {
        hours: I,
        minutes: W,
        seconds: J,
        fractionalMilliseconds: X
      }));
    }
    B = bH9.exec(A);
    if (B) {
      let [Q, Z, G, Y, I, W, J, X] = B;
      return $91(Zn(Gn(X)), Vt1(Z), SN(G.trimLeft(), "day", 1, 31), {
        hours: Y,
        minutes: I,
        seconds: W,
        fractionalMilliseconds: J
      });
    }
    throw new TypeError("Invalid RFC-7231 date-time value");
  };
  var hH9 = A => {
    if (A === null || A === undefined) {
      return;
    }
    let B;
    if (typeof A === "number") {
      B = A;
    } else if (typeof A === "string") {
      B = Ut1(A);
    } else if (typeof A === "object" && A.tag === 1) {
      B = A.value;
    } else {
      throw new TypeError("Epoch timestamps must be expressed as floating point numbers or their string representation");
    }
    if (Number.isNaN(B) || B === Infinity || B === -Infinity) {
      throw new TypeError("Epoch timestamps must be valid, non-Infinite, non-NaN numerics");
    }
    return new Date(Math.round(B * 1000));
  };
  var $91 = (A, B, Q, Z) => {
    let G = B - 1;
    cH9(A, G, Q);
    return new Date(Date.UTC(A, G, Q, SN(Z.hours, "hour", 0, 23), SN(Z.minutes, "minute", 0, 59), SN(Z.seconds, "seconds", 0, 60), pH9(Z.fractionalMilliseconds)));
  };
  var gH9 = A => {
    let B = new Date().getUTCFullYear();
    let Q = Math.floor(B / 100) * 100 + Zn(Gn(A));
    if (Q < B) {
      return Q + 100;
    }
    return Q;
  };
  var uH9 = 1576800000000;
  var mH9 = A => {
    if (A.getTime() - new Date().getTime() > uH9) {
      return new Date(Date.UTC(A.getUTCFullYear() - 100, A.getUTCMonth(), A.getUTCDate(), A.getUTCHours(), A.getUTCMinutes(), A.getUTCSeconds(), A.getUTCMilliseconds()));
    }
    return A;
  };
  var Vt1 = A => {
    let B = $t1.indexOf(A);
    if (B < 0) {
      throw new TypeError(`Invalid month: ${A}`);
    }
    return B + 1;
  };
  var dH9 = [31, 28, 31, 30, 31, 30, 31, 31, 30, 31, 30, 31];
  var cH9 = (A, B, Q) => {
    let Z = dH9[B];
    if (B === 1 && lH9(A)) {
      Z = 29;
    }
    if (Q > Z) {
      throw new TypeError(`Invalid day for ${$t1[B]} in ${A}: ${Q}`);
    }
  };
  var lH9 = A => {
    return A % 4 === 0 && (A % 100 !== 0 || A % 400 === 0);
  };
  var SN = (A, B, Q, Z) => {
    let G = DCA(Gn(A));
    if (G < Q || G > Z) {
      throw new TypeError(`${B} must be between ${Q} and ${Z}, inclusive`);
    }
    return G;
  };
  var pH9 = A => {
    if (A === null || A === undefined) {
      return 0;
    }
    return KCA("0." + A) * 1000;
  };
  var iH9 = A => {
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
  };
  var Gn = A => {
    let B = 0;
    while (B < A.length - 1 && A.charAt(B) === "0") {
      B++;
    }
    if (B === 0) {
      return A;
    }
    return A.slice(B);
  };
  var Rh = function A(B) {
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
  };
  Rh.from = A => {
    if (A && typeof A === "object" && (A instanceof Rh || "deserializeJSON" in A)) {
      return A;
    } else if (typeof A === "string" || Object.getPrototypeOf(A) === String.prototype) {
      return Rh(String(A));
    }
    return Rh(JSON.stringify(A));
  };
  Rh.fromObject = Rh.from;
  function nH9(A) {
    if (A.includes(",") || A.includes("\"")) {
      A = `"${A.replace(/"/g, "\\\"")}"`;
    }
    return A;
  }
  function aH9(A, B, Q) {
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
  var sH9 = A => {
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
  };
  var CCA = class {
    constructor(A, B) {
      this.string = A;
      this.type = B;
      let Q = 0;
      for (let Z = 0; Z < A.length; ++Z) {
        let G = A.charCodeAt(Z);
        if (Z === 0 && G === 45) {
          continue;
        }
        if (G === 46) {
          if (Q) {
            throw new Error("@smithy/core/serde - NumericValue must contain at most one decimal point.");
          }
          Q = 1;
          continue;
        }
        if (G < 48 || G > 57) {
          throw new Error("@smithy/core/serde - NumericValue must only contain [0-9], at most one decimal point \".\", and an optional negation prefix \"-\".");
        }
      }
    }
    toString() {
      return this.string;
    }
    [Symbol.hasInstance](A) {
      if (!A || typeof A !== "object") {
        return false;
      }
      let B = A;
      if (typeof B.string === "string" && typeof B.type === "string" && B.constructor?.name === "NumericValue") {
        return true;
      }
      return false;
    }
  };
  function rH9(A) {
    return new CCA(String(A), "bigDecimal");
  }
}