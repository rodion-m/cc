Th0 => {
  Object.defineProperty(Th0, "__esModule", {
    value: true
  });
  var F7Q = dd1();
  var V7Q = mq();
  var Rl = rD();
  var K7Q = Y$();
  var qh0 = y21();
  function H7Q(A, B, Q) {
    if (!(B in A)) {
      return;
    }
    let Z = A[B];
    let G = Q(Z);
    if (typeof G === "function") {
      Oh0(G, Z);
    }
    A[B] = G;
  }
  function Mh0(A, B, Q) {
    try {
      Object.defineProperty(A, B, {
        value: Q,
        writable: true,
        configurable: true
      });
    } catch (Z) {
      if (V7Q.DEBUG_BUILD) {
        K7Q.logger.log(`Failed to add non-enumerable property "${B}" to object`, A);
      }
    }
  }
  function Oh0(A, B) {
    try {
      let Q = B.prototype || {};
      A.prototype = B.prototype = Q;
      Mh0(A, "__sentry_original__", B);
    } catch (Q) {}
  }
  function z7Q(A) {
    return A.__sentry_original__;
  }
  function D7Q(A) {
    return Object.keys(A).map(B => `${encodeURIComponent(B)}=${encodeURIComponent(A[B])}`).join("&");
  }
  function Rh0(A) {
    if (Rl.isError(A)) {
      return {
        message: A.message,
        name: A.name,
        stack: A.stack,
        ...Lh0(A)
      };
    } else if (Rl.isEvent(A)) {
      let B = {
        type: A.type,
        target: Nh0(A.target),
        currentTarget: Nh0(A.currentTarget),
        ...Lh0(A)
      };
      if (typeof CustomEvent !== "undefined" && Rl.isInstanceOf(A, CustomEvent)) {
        B.detail = A.detail;
      }
      return B;
    } else {
      return A;
    }
  }
  function Nh0(A) {
    try {
      if (Rl.isElement(A)) {
        return F7Q.htmlTreeAsString(A);
      } else {
        return Object.prototype.toString.call(A);
      }
    } catch (B) {
      return "<unknown>";
    }
  }
  function Lh0(A) {
    if (typeof A === "object" && A !== null) {
      let B = {};
      for (let Q in A) {
        if (Object.prototype.hasOwnProperty.call(A, Q)) {
          B[Q] = A[Q];
        }
      }
      return B;
    } else {
      return {};
    }
  }
  function C7Q(A, B = 40) {
    let Q = Object.keys(Rh0(A));
    Q.sort();
    if (!Q.length) {
      return "[object has no keys]";
    }
    if (Q[0].length >= B) {
      return qh0.truncate(Q[0], B);
    }
    for (let Z = Q.length; Z > 0; Z--) {
      let G = Q.slice(0, Z).join(", ");
      if (G.length > B) {
        continue;
      }
      if (Z === Q.length) {
        return G;
      }
      return qh0.truncate(G, B);
    }
    return "";
  }
  function U7Q(A) {
    return ad1(A, new Map());
  }
  function ad1(A, B) {
    if (E7Q(A)) {
      let Q = B.get(A);
      if (Q !== undefined) {
        return Q;
      }
      let Z = {};
      B.set(A, Z);
      for (let G of Object.keys(A)) {
        if (typeof A[G] !== "undefined") {
          Z[G] = ad1(A[G], B);
        }
      }
      return Z;
    }
    if (Array.isArray(A)) {
      let Q = B.get(A);
      if (Q !== undefined) {
        return Q;
      }
      let Z = [];
      B.set(A, Z);
      A.forEach(G => {
        Z.push(ad1(G, B));
      });
      return Z;
    }
    return A;
  }
  function E7Q(A) {
    if (!Rl.isPlainObject(A)) {
      return false;
    }
    try {
      let B = Object.getPrototypeOf(A).constructor.name;
      return !B || B === "Object";
    } catch (B) {
      return true;
    }
  }
  function $7Q(A) {
    let B;
    switch (true) {
      case A === undefined || A === null:
        B = new String(A);
        break;
      case typeof A === "symbol" || typeof A === "bigint":
        B = Object(A);
        break;
      case Rl.isPrimitive(A):
        B = new A.constructor(A);
        break;
      default:
        B = A;
        break;
    }
    return B;
  }
  Th0.addNonEnumerableProperty = Mh0;
  Th0.convertToPlainObject = Rh0;
  Th0.dropUndefinedKeys = U7Q;
  Th0.extractExceptionKeysForMessage = C7Q;
  Th0.fill = H7Q;
  Th0.getOriginalFunction = z7Q;
  Th0.markFunctionWrapped = Oh0;
  Th0.objectify = $7Q;
  Th0.urlEncode = D7Q;
}