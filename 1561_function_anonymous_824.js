(LV8, DUA) => {
  var {
    defineProperty: ZC1,
    getOwnPropertyDescriptor: ID9,
    getOwnPropertyNames: WD9
  } = Object;
  var JD9 = Object.prototype.hasOwnProperty;
  var m8 = (A, B) => ZC1(A, "name", {
    value: B,
    configurable: true
  });
  var XD9 = (A, B) => {
    for (var Q in B) {
      ZC1(A, Q, {
        get: B[Q],
        enumerable: true
      });
    }
  };
  var FD9 = (A, B, Q, Z) => {
    if (B && typeof B === "object" || typeof B === "function") {
      for (let G of WD9(B)) {
        if (!JD9.call(A, G) && G !== Q) {
          ZC1(A, G, {
            get: () => B[G],
            enumerable: !(Z = ID9(B, G)) || Z.enumerable
          });
        }
      }
    }
    return A;
  };
  var VD9 = A => FD9(ZC1({}, "__esModule", {
    value: true
  }), A);
  var WUA = {};
  XD9(WUA, {
    EndpointCache: () => KD9,
    EndpointError: () => kK,
    customEndpointFunctions: () => yt1,
    isIpAddress: () => JUA,
    isValidHostLabel: () => _t1,
    resolveEndpoint: () => yD9
  });
  DUA.exports = VD9(WUA);
  var KD9 = class {
    constructor({
      size: A,
      params: B
    }) {
      this.data = new Map();
      this.parameters = [];
      this.capacity = A ?? 50;
      if (B) {
        this.parameters = B;
      }
    }
    static {
      m8(this, "EndpointCache");
    }
    get(A, B) {
      let Q = this.hash(A);
      if (Q === false) {
        return B();
      }
      if (!this.data.has(Q)) {
        if (this.data.size > this.capacity + 10) {
          let Z = this.data.keys();
          let G = 0;
          while (true) {
            let {
              value: Y,
              done: I
            } = Z.next();
            this.data.delete(Y);
            if (I || ++G > 10) {
              break;
            }
          }
        }
        this.data.set(Q, B());
      }
      return this.data.get(Q);
    }
    size() {
      return this.data.size;
    }
    hash(A) {
      let B = "";
      let {
        parameters: Q
      } = this;
      if (Q.length === 0) {
        return false;
      }
      for (let Z of Q) {
        let G = String(A[Z] ?? "");
        if (G.includes("|;")) {
          return false;
        }
        B += G + "|;";
      }
      return B;
    }
  };
  var HD9 = new RegExp("^(?:25[0-5]|2[0-4]\\d|1\\d\\d|[1-9]\\d|\\d)(?:\\.(?:25[0-5]|2[0-4]\\d|1\\d\\d|[1-9]\\d|\\d)){3}$");
  var JUA = m8(A => HD9.test(A) || A.startsWith("[") && A.endsWith("]"), "isIpAddress");
  var zD9 = new RegExp("^(?!.*-$)(?!-)[a-zA-Z0-9-]{1,63}$");
  var _t1 = m8((A, B = false) => {
    if (!B) {
      return zD9.test(A);
    }
    let Q = A.split(".");
    for (let Z of Q) {
      if (!_t1(Z)) {
        return false;
      }
    }
    return true;
  }, "isValidHostLabel");
  var yt1 = {};
  var R91 = "endpoints";
  function bR(A) {
    if (typeof A !== "object" || A == null) {
      return A;
    }
    if ("ref" in A) {
      return `$${bR(A.ref)}`;
    }
    if ("fn" in A) {
      return `${A.fn}(${(A.argv || []).map(bR).join(", ")})`;
    }
    return JSON.stringify(A, null, 2);
  }
  m8(bR, "toDebugString");
  var kK = class extends Error {
    static {
      m8(this, "EndpointError");
    }
    constructor(A) {
      super(A);
      this.name = "EndpointError";
    }
  };
  var DD9 = m8((A, B) => A === B, "booleanEquals");
  var CD9 = m8(A => {
    let B = A.split(".");
    let Q = [];
    for (let Z of B) {
      let G = Z.indexOf("[");
      if (G !== -1) {
        if (Z.indexOf("]") !== Z.length - 1) {
          throw new kK(`Path: '${A}' does not end with ']'`);
        }
        let Y = Z.slice(G + 1, -1);
        if (Number.isNaN(parseInt(Y))) {
          throw new kK(`Invalid array index: '${Y}' in path: '${A}'`);
        }
        if (G !== 0) {
          Q.push(Z.slice(0, G));
        }
        Q.push(Y);
      } else {
        Q.push(Z);
      }
    }
    return Q;
  }, "getAttrPathList");
  var XUA = m8((A, B) => CD9(B).reduce((Q, Z) => {
    if (typeof Q !== "object") {
      throw new kK(`Index '${Z}' in '${B}' not found in '${JSON.stringify(A)}'`);
    } else if (Array.isArray(Q)) {
      return Q[parseInt(Z)];
    }
    return Q[Z];
  }, A), "getAttr");
  var UD9 = m8(A => A != null, "isSet");
  var ED9 = m8(A => !A, "not");
  var kt1 = IUA();
  var jt1 = {
    [kt1.EndpointURLScheme.HTTP]: 80,
    [kt1.EndpointURLScheme.HTTPS]: 443
  };
  var $D9 = m8(A => {
    let B = (() => {
      try {
        if (A instanceof URL) {
          return A;
        }
        if (typeof A === "object" && "hostname" in A) {
          let {
            hostname: K,
            port: H,
            protocol: z = "",
            path: D = "",
            query: C = {}
          } = A;
          let w = new URL(`${z}//${K}${H ? `:${H}` : ""}${D}`);
          w.search = Object.entries(C).map(([L, N]) => `${L}=${N}`).join("&");
          return w;
        }
        return new URL(A);
      } catch (K) {
        return null;
      }
    })();
    if (!B) {
      console.error(`Unable to parse ${JSON.stringify(A)} as a whatwg URL.`);
      return null;
    }
    let Q = B.href;
    let {
      host: Z,
      hostname: G,
      pathname: Y,
      protocol: I,
      search: W
    } = B;
    if (W) {
      return null;
    }
    let J = I.slice(0, -1);
    if (!Object.values(kt1.EndpointURLScheme).includes(J)) {
      return null;
    }
    let X = JUA(G);
    let F = Q.includes(`${Z}:${jt1[J]}`) || typeof A === "string" && A.includes(`${Z}:${jt1[J]}`);
    let V = `${Z}${F ? `:${jt1[J]}` : ""}`;
    return {
      scheme: J,
      authority: V,
      path: Y,
      normalizedPath: Y.endsWith("/") ? Y : `${Y}/`,
      isIp: X
    };
  }, "parseURL");
  var wD9 = m8((A, B) => A === B, "stringEquals");
  var qD9 = m8((A, B, Q, Z) => {
    if (B >= Q || A.length < Q) {
      return null;
    }
    if (!Z) {
      return A.substring(B, Q);
    }
    return A.substring(A.length - Q, A.length - B);
  }, "substring");
  var ND9 = m8(A => encodeURIComponent(A).replace(/[!*'()]/g, B => `%${B.charCodeAt(0).toString(16).toUpperCase()}`), "uriEncode");
  var LD9 = {
    booleanEquals: DD9,
    getAttr: XUA,
    isSet: UD9,
    isValidHostLabel: _t1,
    not: ED9,
    parseURL: $D9,
    stringEquals: wD9,
    substring: qD9,
    uriEncode: ND9
  };
  var FUA = m8((A, B) => {
    let Q = [];
    let Z = {
      ...B.endpointParams,
      ...B.referenceRecord
    };
    let G = 0;
    while (G < A.length) {
      let Y = A.indexOf("{", G);
      if (Y === -1) {
        Q.push(A.slice(G));
        break;
      }
      Q.push(A.slice(G, Y));
      let I = A.indexOf("}", Y);
      if (I === -1) {
        Q.push(A.slice(Y));
        break;
      }
      if (A[Y + 1] === "{" && A[I + 1] === "}") {
        Q.push(A.slice(Y + 1, I));
        G = I + 2;
      }
      let W = A.substring(Y + 1, I);
      if (W.includes("#")) {
        let [J, X] = W.split("#");
        Q.push(XUA(Z[J], X));
      } else {
        Q.push(Z[W]);
      }
      G = I + 1;
    }
    return Q.join("");
  }, "evaluateTemplate");
  var MD9 = m8(({
    ref: A
  }, B) => {
    return {
      ...B.endpointParams,
      ...B.referenceRecord
    }[A];
  }, "getReferenceValue");
  var GC1 = m8((A, B, Q) => {
    if (typeof A === "string") {
      return FUA(A, Q);
    } else if (A.fn) {
      return VUA(A, Q);
    } else if (A.ref) {
      return MD9(A, Q);
    }
    throw new kK(`'${B}': ${String(A)} is not a string, function or reference.`);
  }, "evaluateExpression");
  var VUA = m8(({
    fn: A,
    argv: B
  }, Q) => {
    let Z = B.map(Y => ["boolean", "number"].includes(typeof Y) ? Y : GC1(Y, "arg", Q));
    let G = A.split(".");
    if (G[0] in yt1 && G[1] != null) {
      return yt1[G[0]][G[1]](...Z);
    }
    return LD9[A](...Z);
  }, "callFunction");
  var OD9 = m8(({
    assign: A,
    ...B
  }, Q) => {
    if (A && A in Q.referenceRecord) {
      throw new kK(`'${A}' is already defined in Reference Record.`);
    }
    let Z = VUA(B, Q);
    Q.logger?.debug?.(`${R91} evaluateCondition: ${bR(B)} = ${bR(Z)}`);
    return {
      result: Z === "" ? true : !!Z,
      ...(A != null && {
        toAssign: {
          name: A,
          value: Z
        }
      })
    };
  }, "evaluateCondition");
  var xt1 = m8((A = [], B) => {
    let Q = {};
    for (let Z of A) {
      let {
        result: G,
        toAssign: Y
      } = OD9(Z, {
        ...B,
        referenceRecord: {
          ...B.referenceRecord,
          ...Q
        }
      });
      if (!G) {
        return {
          result: G
        };
      }
      if (Y) {
        Q[Y.name] = Y.value;
        B.logger?.debug?.(`${R91} assign: ${Y.name} := ${bR(Y.value)}`);
      }
    }
    return {
      result: true,
      referenceRecord: Q
    };
  }, "evaluateConditions");
  var RD9 = m8((A, B) => Object.entries(A).reduce((Q, [Z, G]) => ({
    ...Q,
    [Z]: G.map(Y => {
      let I = GC1(Y, "Header value entry", B);
      if (typeof I !== "string") {
        throw new kK(`Header '${Z}' value '${I}' is not a string`);
      }
      return I;
    })
  }), {}), "getEndpointHeaders");
  var KUA = m8((A, B) => {
    if (Array.isArray(A)) {
      return A.map(Q => KUA(Q, B));
    }
    switch (typeof A) {
      case "string":
        return FUA(A, B);
      case "object":
        if (A === null) {
          throw new kK(`Unexpected endpoint property: ${A}`);
        }
        return HUA(A, B);
      case "boolean":
        return A;
      default:
        throw new kK(`Unexpected endpoint property type: ${typeof A}`);
    }
  }, "getEndpointProperty");
  var HUA = m8((A, B) => Object.entries(A).reduce((Q, [Z, G]) => ({
    ...Q,
    [Z]: KUA(G, B)
  }), {}), "getEndpointProperties");
  var TD9 = m8((A, B) => {
    let Q = GC1(A, "Endpoint URL", B);
    if (typeof Q === "string") {
      try {
        return new URL(Q);
      } catch (Z) {
        console.error(`Failed to construct URL with ${Q}`, Z);
        throw Z;
      }
    }
    throw new kK(`Endpoint URL must be a string, got ${typeof Q}`);
  }, "getEndpointUrl");
  var PD9 = m8((A, B) => {
    let {
      conditions: Q,
      endpoint: Z
    } = A;
    let {
      result: G,
      referenceRecord: Y
    } = xt1(Q, B);
    if (!G) {
      return;
    }
    let I = {
      ...B,
      referenceRecord: {
        ...B.referenceRecord,
        ...Y
      }
    };
    let {
      url: W,
      properties: J,
      headers: X
    } = Z;
    B.logger?.debug?.(`${R91} Resolving endpoint from template: ${bR(Z)}`);
    return {
      ...(X != null && {
        headers: RD9(X, I)
      }),
      ...(J != null && {
        properties: HUA(J, I)
      }),
      url: TD9(W, I)
    };
  }, "evaluateEndpointRule");
  var SD9 = m8((A, B) => {
    let {
      conditions: Q,
      error: Z
    } = A;
    let {
      result: G,
      referenceRecord: Y
    } = xt1(Q, B);
    if (!G) {
      return;
    }
    throw new kK(GC1(Z, "Error", {
      ...B,
      referenceRecord: {
        ...B.referenceRecord,
        ...Y
      }
    }));
  }, "evaluateErrorRule");
  var jD9 = m8((A, B) => {
    let {
      conditions: Q,
      rules: Z
    } = A;
    let {
      result: G,
      referenceRecord: Y
    } = xt1(Q, B);
    if (!G) {
      return;
    }
    return zUA(Z, {
      ...B,
      referenceRecord: {
        ...B.referenceRecord,
        ...Y
      }
    });
  }, "evaluateTreeRule");
  var zUA = m8((A, B) => {
    for (let Q of A) {
      if (Q.type === "endpoint") {
        let Z = PD9(Q, B);
        if (Z) {
          return Z;
        }
      } else if (Q.type === "error") {
        SD9(Q, B);
      } else if (Q.type === "tree") {
        let Z = jD9(Q, B);
        if (Z) {
          return Z;
        }
      } else {
        throw new kK(`Unknown endpoint rule: ${Q}`);
      }
    }
    throw new kK("Rules evaluation failed");
  }, "evaluateRules");
  var yD9 = m8((A, B) => {
    let {
      endpointParams: Q,
      logger: Z
    } = B;
    let {
      parameters: G,
      rules: Y
    } = A;
    B.logger?.debug?.(`${R91} Initial EndpointParams: ${bR(Q)}`);
    let I = Object.entries(G).filter(([, X]) => X.default != null).map(([X, F]) => [X, F.default]);
    if (I.length > 0) {
      for (let [X, F] of I) {
        Q[X] = Q[X] ?? F;
      }
    }
    let W = Object.entries(G).filter(([, X]) => X.required).map(([X]) => X);
    for (let X of W) {
      if (Q[X] == null) {
        throw new kK(`Missing required parameter: '${X}'`);
      }
    }
    let J = zUA(Y, {
      endpointParams: Q,
      logger: Z,
      referenceRecord: {}
    });
    B.logger?.debug?.(`${R91} Resolved endpoint: ${bR(J)}`);
    return J;
  }, "resolveEndpoint");
}