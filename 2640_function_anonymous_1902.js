Y$0 => {
  var MQ = Y$0;
  MQ.asPromise = B$0();
  MQ.base64 = yDB();
  MQ.EventEmitter = _DB();
  MQ.float = uDB();
  MQ.inquire = Z$0();
  MQ.utf8 = cDB();
  MQ.pool = pDB();
  MQ.LongBits = nDB();
  MQ.isNode = Boolean(typeof global !== "undefined" && global && global.process && global.process.versions && global.process.versions.node);
  MQ.global = MQ.isNode && global || typeof window !== "undefined" && window || typeof self !== "undefined" && self || Y$0;
  MQ.emptyArray = Object.freeze ? Object.freeze([]) : [];
  MQ.emptyObject = Object.freeze ? Object.freeze({}) : {};
  MQ.isInteger = Number.isInteger || function A(B) {
    return typeof B === "number" && isFinite(B) && Math.floor(B) === B;
  };
  MQ.isString = function A(B) {
    return typeof B === "string" || B instanceof String;
  };
  MQ.isObject = function A(B) {
    return B && typeof B === "object";
  };
  MQ.isset = MQ.isSet = function A(B, Q) {
    var Z = B[Q];
    if (Z != null && B.hasOwnProperty(Q)) {
      return typeof Z !== "object" || (Array.isArray(Z) ? Z.length : Object.keys(Z).length) > 0;
    }
    return false;
  };
  MQ.Buffer = function () {
    try {
      var A = MQ.inquire("buffer").Buffer;
      if (A.prototype.utf8Write) {
        return A;
      } else {
        return null;
      }
    } catch (B) {
      return null;
    }
  }();
  MQ._Buffer_from = null;
  MQ._Buffer_allocUnsafe = null;
  MQ.newBuffer = function A(B) {
    if (typeof B === "number") {
      if (MQ.Buffer) {
        return MQ._Buffer_allocUnsafe(B);
      } else {
        return new MQ.Array(B);
      }
    } else if (MQ.Buffer) {
      return MQ._Buffer_from(B);
    } else if (typeof Uint8Array === "undefined") {
      return B;
    } else {
      return new Uint8Array(B);
    }
  };
  MQ.Array = typeof Uint8Array !== "undefined" ? Uint8Array : Array;
  MQ.Long = MQ.global.dcodeIO && MQ.global.dcodeIO.Long || MQ.global.Long || MQ.inquire("long");
  MQ.key2Re = /^true|false|0|1$/;
  MQ.key32Re = /^-?(?:0|[1-9][0-9]*)$/;
  MQ.key64Re = /^(?:[\\x00-\\xff]{8}|-?(?:0|[1-9][0-9]*))$/;
  MQ.longToHash = function A(B) {
    if (B) {
      return MQ.LongBits.from(B).toHash();
    } else {
      return MQ.LongBits.zeroHash;
    }
  };
  MQ.longFromHash = function A(B, Q) {
    var Z = MQ.LongBits.fromHash(B);
    if (MQ.Long) {
      return MQ.Long.fromBits(Z.lo, Z.hi, Q);
    }
    return Z.toNumber(Boolean(Q));
  };
  function aDB(A, B, Q) {
    for (var Z = Object.keys(B), G = 0; G < Z.length; ++G) {
      if (A[Z[G]] === undefined || !Q) {
        A[Z[G]] = B[Z[G]];
      }
    }
    return A;
  }
  MQ.merge = aDB;
  MQ.lcFirst = function A(B) {
    return B.charAt(0).toLowerCase() + B.substring(1);
  };
  function sDB(A) {
    function B(Q, Z) {
      if (!(this instanceof B)) {
        return new B(Q, Z);
      }
      Object.defineProperty(this, "message", {
        get: function () {
          return Q;
        }
      });
      if (Error.captureStackTrace) {
        Error.captureStackTrace(this, B);
      } else {
        Object.defineProperty(this, "stack", {
          value: new Error().stack || ""
        });
      }
      if (Z) {
        aDB(this, Z);
      }
    }
    B.prototype = Object.create(Error.prototype, {
      constructor: {
        value: B,
        writable: true,
        enumerable: false,
        configurable: true
      },
      name: {
        get: function Q() {
          return A;
        },
        set: undefined,
        enumerable: false,
        configurable: true
      },
      toString: {
        value: function Q() {
          return this.name + ": " + this.message;
        },
        writable: true,
        enumerable: false,
        configurable: true
      }
    });
    return B;
  }
  MQ.newError = sDB;
  MQ.ProtocolError = sDB("ProtocolError");
  MQ.oneOfGetter = function A(B) {
    var Q = {};
    for (var Z = 0; Z < B.length; ++Z) {
      Q[B[Z]] = 1;
    }
    return function () {
      var G = Object.keys(this);
      for (var Y = G.length - 1; Y > -1; --Y) {
        if (Q[G[Y]] === 1 && this[G[Y]] !== undefined && this[G[Y]] !== null) {
          return G[Y];
        }
      }
    };
  };
  MQ.oneOfSetter = function A(B) {
    return function (Q) {
      for (var Z = 0; Z < B.length; ++Z) {
        if (B[Z] !== Q) {
          delete this[B[Z]];
        }
      }
    };
  };
  MQ.toJSONOptions = {
    longs: String,
    enums: String,
    bytes: String,
    json: true
  };
  MQ._configure = function () {
    var A = MQ.Buffer;
    if (!A) {
      MQ._Buffer_from = MQ._Buffer_allocUnsafe = null;
      return;
    }
    MQ._Buffer_from = A.from !== Uint8Array.from && A.from || function B(Q, Z) {
      return new A(Q, Z);
    };
    MQ._Buffer_allocUnsafe = A.allocUnsafe || function B(Q) {
      return new A(Q);
    };
  };
}