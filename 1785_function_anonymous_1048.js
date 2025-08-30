(B$8, laA) => {
  var {
    types: oN,
    inspect: k44
  } = X1("node:util");
  var {
    markAsUncloneable: _44
  } = X1("node:worker_threads");
  var {
    toUSVString: x44
  } = s4();
  var Y2 = {
    converters: {},
    util: {},
    errors: {}
  };
  Y2.errors.exception = function (A) {
    return new TypeError(`${A.header}: ${A.message}`);
  };
  Y2.errors.conversionFailed = function (A) {
    let B = A.types.length === 1 ? "" : " one of";
    let Q = `${A.argument} could not be converted to${B}: ${A.types.join(", ")}.`;
    return Y2.errors.exception({
      header: A.prefix,
      message: Q
    });
  };
  Y2.errors.invalidArgument = function (A) {
    return Y2.errors.exception({
      header: A.prefix,
      message: `"${A.value}" is an invalid ${A.type}.`
    });
  };
  Y2.brandCheck = function (A, B, Q) {
    if (Q?.strict !== false) {
      if (!(A instanceof B)) {
        let Z = new TypeError("Illegal invocation");
        Z.code = "ERR_INVALID_THIS";
        throw Z;
      }
    } else if (A?.[Symbol.toStringTag] !== B.prototype[Symbol.toStringTag]) {
      let Z = new TypeError("Illegal invocation");
      Z.code = "ERR_INVALID_THIS";
      throw Z;
    }
  };
  Y2.argumentLengthCheck = function ({
    length: A
  }, B, Q) {
    if (A < B) {
      throw Y2.errors.exception({
        message: `${B} argument${B !== 1 ? "s" : ""} required, but${A ? " only" : ""} ${A} found.`,
        header: Q
      });
    }
  };
  Y2.illegalConstructor = function () {
    throw Y2.errors.exception({
      header: "TypeError",
      message: "Illegal constructor"
    });
  };
  Y2.util.Type = function (A) {
    switch (typeof A) {
      case "undefined":
        return "Undefined";
      case "boolean":
        return "Boolean";
      case "string":
        return "String";
      case "symbol":
        return "Symbol";
      case "number":
        return "Number";
      case "bigint":
        return "BigInt";
      case "function":
      case "object":
        {
          if (A === null) {
            return "Null";
          }
          return "Object";
        }
    }
  };
  Y2.util.markAsUncloneable = _44 || (() => {});
  Y2.util.ConvertToInt = function (A, B, Q, Z) {
    let G;
    let Y;
    if (B === 64) {
      G = Math.pow(2, 53) - 1;
      if (Q === "unsigned") {
        Y = 0;
      } else {
        Y = Math.pow(-2, 53) + 1;
      }
    } else if (Q === "unsigned") {
      Y = 0;
      G = Math.pow(2, B) - 1;
    } else {
      Y = Math.pow(-2, B) - 1;
      G = Math.pow(2, B - 1) - 1;
    }
    let I = Number(A);
    if (I === 0) {
      I = 0;
    }
    if (Z?.enforceRange === true) {
      if (Number.isNaN(I) || I === Number.POSITIVE_INFINITY || I === Number.NEGATIVE_INFINITY) {
        throw Y2.errors.exception({
          header: "Integer conversion",
          message: `Could not convert ${Y2.util.Stringify(A)} to an integer.`
        });
      }
      I = Y2.util.IntegerPart(I);
      if (I < Y || I > G) {
        throw Y2.errors.exception({
          header: "Integer conversion",
          message: `Value must be between ${Y}-${G}, got ${I}.`
        });
      }
      return I;
    }
    if (!Number.isNaN(I) && Z?.clamp === true) {
      I = Math.min(Math.max(I, Y), G);
      if (Math.floor(I) % 2 === 0) {
        I = Math.floor(I);
      } else {
        I = Math.ceil(I);
      }
      return I;
    }
    if (Number.isNaN(I) || I === 0 && Object.is(0, I) || I === Number.POSITIVE_INFINITY || I === Number.NEGATIVE_INFINITY) {
      return 0;
    }
    I = Y2.util.IntegerPart(I);
    I = I % Math.pow(2, B);
    if (Q === "signed" && I >= Math.pow(2, B) - 1) {
      return I - Math.pow(2, B);
    }
    return I;
  };
  Y2.util.IntegerPart = function (A) {
    let B = Math.floor(Math.abs(A));
    if (A < 0) {
      return B * -1;
    }
    return B;
  };
  Y2.util.Stringify = function (A) {
    switch (Y2.util.Type(A)) {
      case "Symbol":
        return `Symbol(${A.description})`;
      case "Object":
        return k44(A);
      case "String":
        return `"${A}"`;
      default:
        return `${A}`;
    }
  };
  Y2.sequenceConverter = function (A) {
    return (B, Q, Z, G) => {
      if (Y2.util.Type(B) !== "Object") {
        throw Y2.errors.exception({
          header: Q,
          message: `${Z} (${Y2.util.Stringify(B)}) is not iterable.`
        });
      }
      let Y = typeof G === "function" ? G() : B?.[Symbol.iterator]?.();
      let I = [];
      let W = 0;
      if (Y === undefined || typeof Y.next !== "function") {
        throw Y2.errors.exception({
          header: Q,
          message: `${Z} is not iterable.`
        });
      }
      while (true) {
        let {
          done: J,
          value: X
        } = Y.next();
        if (J) {
          break;
        }
        I.push(A(X, Q, `${Z}[${W++}]`));
      }
      return I;
    };
  };
  Y2.recordConverter = function (A, B) {
    return (Q, Z, G) => {
      if (Y2.util.Type(Q) !== "Object") {
        throw Y2.errors.exception({
          header: Z,
          message: `${G} ("${Y2.util.Type(Q)}") is not an Object.`
        });
      }
      let Y = {};
      if (!oN.isProxy(Q)) {
        let W = [...Object.getOwnPropertyNames(Q), ...Object.getOwnPropertySymbols(Q)];
        for (let J of W) {
          let X = A(J, Z, G);
          let F = B(Q[J], Z, G);
          Y[X] = F;
        }
        return Y;
      }
      let I = Reflect.ownKeys(Q);
      for (let W of I) {
        if (Reflect.getOwnPropertyDescriptor(Q, W)?.enumerable) {
          let X = A(W, Z, G);
          let F = B(Q[W], Z, G);
          Y[X] = F;
        }
      }
      return Y;
    };
  };
  Y2.interfaceConverter = function (A) {
    return (B, Q, Z, G) => {
      if (G?.strict !== false && !(B instanceof A)) {
        throw Y2.errors.exception({
          header: Q,
          message: `Expected ${Z} ("${Y2.util.Stringify(B)}") to be an instance of ${A.name}.`
        });
      }
      return B;
    };
  };
  Y2.dictionaryConverter = function (A) {
    return (B, Q, Z) => {
      let G = Y2.util.Type(B);
      let Y = {};
      if (G === "Null" || G === "Undefined") {
        return Y;
      } else if (G !== "Object") {
        throw Y2.errors.exception({
          header: Q,
          message: `Expected ${B} to be one of: Null, Undefined, Object.`
        });
      }
      for (let I of A) {
        let {
          key: W,
          defaultValue: J,
          required: X,
          converter: F
        } = I;
        if (X === true) {
          if (!Object.hasOwn(B, W)) {
            throw Y2.errors.exception({
              header: Q,
              message: `Missing required key "${W}".`
            });
          }
        }
        let V = B[W];
        let K = Object.hasOwn(I, "defaultValue");
        if (K && V !== null) {
          V ??= J();
        }
        if (X || K || V !== undefined) {
          V = F(V, Q, `${Z}.${W}`);
          if (I.allowedValues && !I.allowedValues.includes(V)) {
            throw Y2.errors.exception({
              header: Q,
              message: `${V} is not an accepted type. Expected one of ${I.allowedValues.join(", ")}.`
            });
          }
          Y[W] = V;
        }
      }
      return Y;
    };
  };
  Y2.nullableConverter = function (A) {
    return (B, Q, Z) => {
      if (B === null) {
        return B;
      }
      return A(B, Q, Z);
    };
  };
  Y2.converters.DOMString = function (A, B, Q, Z) {
    if (A === null && Z?.legacyNullToEmptyString) {
      return "";
    }
    if (typeof A === "symbol") {
      throw Y2.errors.exception({
        header: B,
        message: `${Q} is a symbol, which cannot be converted to a DOMString.`
      });
    }
    return String(A);
  };
  Y2.converters.ByteString = function (A, B, Q) {
    let Z = Y2.converters.DOMString(A, B, Q);
    for (let G = 0; G < Z.length; G++) {
      if (Z.charCodeAt(G) > 255) {
        throw new TypeError(`Cannot convert argument to a ByteString because the character at index ${G} has a value of ${Z.charCodeAt(G)} which is greater than 255.`);
      }
    }
    return Z;
  };
  Y2.converters.USVString = x44;
  Y2.converters.boolean = function (A) {
    return Boolean(A);
  };
  Y2.converters.any = function (A) {
    return A;
  };
  Y2.converters["long long"] = function (A, B, Q) {
    return Y2.util.ConvertToInt(A, 64, "signed", undefined, B, Q);
  };
  Y2.converters["unsigned long long"] = function (A, B, Q) {
    return Y2.util.ConvertToInt(A, 64, "unsigned", undefined, B, Q);
  };
  Y2.converters["unsigned long"] = function (A, B, Q) {
    return Y2.util.ConvertToInt(A, 32, "unsigned", undefined, B, Q);
  };
  Y2.converters["unsigned short"] = function (A, B, Q, Z) {
    return Y2.util.ConvertToInt(A, 16, "unsigned", Z, B, Q);
  };
  Y2.converters.ArrayBuffer = function (A, B, Q, Z) {
    if (Y2.util.Type(A) !== "Object" || !oN.isAnyArrayBuffer(A)) {
      throw Y2.errors.conversionFailed({
        prefix: B,
        argument: `${Q} ("${Y2.util.Stringify(A)}")`,
        types: ["ArrayBuffer"]
      });
    }
    if (Z?.allowShared === false && oN.isSharedArrayBuffer(A)) {
      throw Y2.errors.exception({
        header: "ArrayBuffer",
        message: "SharedArrayBuffer is not allowed."
      });
    }
    if (A.resizable || A.growable) {
      throw Y2.errors.exception({
        header: "ArrayBuffer",
        message: "Received a resizable ArrayBuffer."
      });
    }
    return A;
  };
  Y2.converters.TypedArray = function (A, B, Q, Z, G) {
    if (Y2.util.Type(A) !== "Object" || !oN.isTypedArray(A) || A.constructor.name !== B.name) {
      throw Y2.errors.conversionFailed({
        prefix: Q,
        argument: `${Z} ("${Y2.util.Stringify(A)}")`,
        types: [B.name]
      });
    }
    if (G?.allowShared === false && oN.isSharedArrayBuffer(A.buffer)) {
      throw Y2.errors.exception({
        header: "ArrayBuffer",
        message: "SharedArrayBuffer is not allowed."
      });
    }
    if (A.buffer.resizable || A.buffer.growable) {
      throw Y2.errors.exception({
        header: "ArrayBuffer",
        message: "Received a resizable ArrayBuffer."
      });
    }
    return A;
  };
  Y2.converters.DataView = function (A, B, Q, Z) {
    if (Y2.util.Type(A) !== "Object" || !oN.isDataView(A)) {
      throw Y2.errors.exception({
        header: B,
        message: `${Q} is not a DataView.`
      });
    }
    if (Z?.allowShared === false && oN.isSharedArrayBuffer(A.buffer)) {
      throw Y2.errors.exception({
        header: "ArrayBuffer",
        message: "SharedArrayBuffer is not allowed."
      });
    }
    if (A.buffer.resizable || A.buffer.growable) {
      throw Y2.errors.exception({
        header: "ArrayBuffer",
        message: "Received a resizable ArrayBuffer."
      });
    }
    return A;
  };
  Y2.converters.BufferSource = function (A, B, Q, Z) {
    if (oN.isAnyArrayBuffer(A)) {
      return Y2.converters.ArrayBuffer(A, B, Q, {
        ...Z,
        allowShared: false
      });
    }
    if (oN.isTypedArray(A)) {
      return Y2.converters.TypedArray(A, A.constructor, B, Q, {
        ...Z,
        allowShared: false
      });
    }
    if (oN.isDataView(A)) {
      return Y2.converters.DataView(A, B, Q, {
        ...Z,
        allowShared: false
      });
    }
    throw Y2.errors.conversionFailed({
      prefix: B,
      argument: `${Q} ("${Y2.util.Stringify(A)}")`,
      types: ["BufferSource"]
    });
  };
  Y2.converters["sequence<ByteString>"] = Y2.sequenceConverter(Y2.converters.ByteString);
  Y2.converters["sequence<sequence<ByteString>>"] = Y2.sequenceConverter(Y2.converters["sequence<ByteString>"]);
  Y2.converters["record<ByteString, ByteString>"] = Y2.recordConverter(Y2.converters.ByteString, Y2.converters.ByteString);
  laA.exports = {
    webidl: Y2
  };
}