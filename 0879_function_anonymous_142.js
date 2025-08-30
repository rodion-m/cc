wg0 => {
  Object.defineProperty(wg0, "__esModule", {
    value: true
  });
  var Nc1 = rD();
  var aZQ = qc1();
  var sZQ = oD();
  var rZQ = DF1();
  function Eg0(A, B = 100, Q = Infinity) {
    try {
      return SF1("", A, B, Q);
    } catch (Z) {
      return {
        ERROR: `**non-serializable** (${Z})`
      };
    }
  }
  function $g0(A, B = 3, Q = 102400) {
    let Z = Eg0(A, B);
    if (AGQ(Z) > Q) {
      return $g0(A, B - 1, Q);
    }
    return Z;
  }
  function SF1(A, B, Q = Infinity, Z = Infinity, G = aZQ.memoBuilder()) {
    let [Y, I] = G;
    if (B == null || ["number", "boolean", "string"].includes(typeof B) && !Nc1.isNaN(B)) {
      return B;
    }
    let W = oZQ(A, B);
    if (!W.startsWith("[object ")) {
      return W;
    }
    if (B.__sentry_skip_normalization__) {
      return B;
    }
    let J = typeof B.__sentry_override_normalization_depth__ === "number" ? B.__sentry_override_normalization_depth__ : Q;
    if (J === 0) {
      return W.replace("object ", "");
    }
    if (Y(B)) {
      return "[Circular ~]";
    }
    let X = B;
    if (X && typeof X.toJSON === "function") {
      try {
        let H = X.toJSON();
        return SF1("", H, J - 1, Z, G);
      } catch (H) {}
    }
    let F = Array.isArray(B) ? [] : {};
    let V = 0;
    let K = sZQ.convertToPlainObject(B);
    for (let H in K) {
      if (!Object.prototype.hasOwnProperty.call(K, H)) {
        continue;
      }
      if (V >= Z) {
        F[H] = "[MaxProperties ~]";
        break;
      }
      let z = K[H];
      F[H] = SF1(H, z, J - 1, Z, G);
      V++;
    }
    I(B);
    return F;
  }
  function oZQ(A, B) {
    try {
      if (A === "domain" && B && typeof B === "object" && B._events) {
        return "[Domain]";
      }
      if (A === "domainEmitter") {
        return "[DomainEmitter]";
      }
      if (typeof global !== "undefined" && B === global) {
        return "[Global]";
      }
      if (typeof window !== "undefined" && B === window) {
        return "[Window]";
      }
      if (typeof document !== "undefined" && B === document) {
        return "[Document]";
      }
      if (Nc1.isVueViewModel(B)) {
        return "[VueViewModel]";
      }
      if (Nc1.isSyntheticEvent(B)) {
        return "[SyntheticEvent]";
      }
      if (typeof B === "number" && B !== B) {
        return "[NaN]";
      }
      if (typeof B === "function") {
        return `[Function: ${rZQ.getFunctionName(B)}]`;
      }
      if (typeof B === "symbol") {
        return `[${String(B)}]`;
      }
      if (typeof B === "bigint") {
        return `[BigInt: ${String(B)}]`;
      }
      let Q = tZQ(B);
      if (/^HTML(\w*)Element$/.test(Q)) {
        return `[HTMLElement: ${Q}]`;
      }
      return `[object ${Q}]`;
    } catch (Q) {
      return `**non-serializable** (${Q})`;
    }
  }
  function tZQ(A) {
    let B = Object.getPrototypeOf(A);
    if (B) {
      return B.constructor.name;
    } else {
      return "null prototype";
    }
  }
  function eZQ(A) {
    return ~-encodeURI(A).split(/%..|./).length;
  }
  function AGQ(A) {
    return eZQ(JSON.stringify(A));
  }
  function BGQ(A, B) {
    let Q = B.replace(/\\/g, "/").replace(/[|\\{}()[\]^$+*?.]/g, "\\$&");
    let Z = A;
    try {
      Z = decodeURI(A);
    } catch (G) {}
    return Z.replace(/\\/g, "/").replace(/webpack:\/?/g, "").replace(new RegExp(`(file://)?/*${Q}/*`, "ig"), "app:///");
  }
  wg0.normalize = Eg0;
  wg0.normalizeToSize = $g0;
  wg0.normalizeUrlToBase = BGQ;
  wg0.walk = SF1;
}