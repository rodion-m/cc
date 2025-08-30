(HN8, aA2) => {
  var {
    defineProperty: Oq1,
    getOwnPropertyDescriptor: TX4,
    getOwnPropertyNames: PX4
  } = Object;
  var SX4 = Object.prototype.hasOwnProperty;
  var mk = (A, B) => Oq1(A, "name", {
    value: B,
    configurable: true
  });
  var jX4 = (A, B) => {
    for (var Q in B) {
      Oq1(A, Q, {
        get: B[Q],
        enumerable: true
      });
    }
  };
  var yX4 = (A, B, Q, Z) => {
    if (B && typeof B === "object" || typeof B === "function") {
      for (let G of PX4(B)) {
        if (!SX4.call(A, G) && G !== Q) {
          Oq1(A, G, {
            get: () => B[G],
            enumerable: !(Z = TX4(B, G)) || Z.enumerable
          });
        }
      }
    }
    return A;
  };
  var kX4 = A => yX4(Oq1({}, "__esModule", {
    value: true
  }), A);
  var lA2 = {};
  jX4(lA2, {
    Field: () => vX4,
    Fields: () => bX4,
    HttpRequest: () => fX4,
    HttpResponse: () => hX4,
    IHttpRequest: () => pA2.HttpRequest,
    getHttpHandlerExtensionConfiguration: () => _X4,
    isValidHostname: () => nA2,
    resolveHttpHandlerRuntimeConfig: () => xX4
  });
  aA2.exports = kX4(lA2);
  var _X4 = mk(A => {
    return {
      setHttpHandler(B) {
        A.httpHandler = B;
      },
      httpHandler() {
        return A.httpHandler;
      },
      updateHttpClientConfig(B, Q) {
        A.httpHandler?.updateHttpClientConfig(B, Q);
      },
      httpHandlerConfigs() {
        return A.httpHandler.httpHandlerConfigs();
      }
    };
  }, "getHttpHandlerExtensionConfiguration");
  var xX4 = mk(A => {
    return {
      httpHandler: A.httpHandler()
    };
  }, "resolveHttpHandlerRuntimeConfig");
  var pA2 = o40();
  var vX4 = class {
    static {
      mk(this, "Field");
    }
    constructor({
      name: A,
      kind: B = pA2.FieldPosition.HEADER,
      values: Q = []
    }) {
      this.name = A;
      this.kind = B;
      this.values = Q;
    }
    add(A) {
      this.values.push(A);
    }
    set(A) {
      this.values = A;
    }
    remove(A) {
      this.values = this.values.filter(B => B !== A);
    }
    toString() {
      return this.values.map(A => A.includes(",") || A.includes(" ") ? `"${A}"` : A).join(", ");
    }
    get() {
      return this.values;
    }
  };
  var bX4 = class {
    constructor({
      fields: A = [],
      encoding: B = "utf-8"
    }) {
      this.entries = {};
      A.forEach(this.setField.bind(this));
      this.encoding = B;
    }
    static {
      mk(this, "Fields");
    }
    setField(A) {
      this.entries[A.name.toLowerCase()] = A;
    }
    getField(A) {
      return this.entries[A.toLowerCase()];
    }
    removeField(A) {
      delete this.entries[A.toLowerCase()];
    }
    getByType(A) {
      return Object.values(this.entries).filter(B => B.kind === A);
    }
  };
  var fX4 = class A {
    static {
      mk(this, "HttpRequest");
    }
    constructor(B) {
      this.method = B.method || "GET";
      this.hostname = B.hostname || "localhost";
      this.port = B.port;
      this.query = B.query || {};
      this.headers = B.headers || {};
      this.body = B.body;
      this.protocol = B.protocol ? B.protocol.slice(-1) !== ":" ? `${B.protocol}:` : B.protocol : "https:";
      this.path = B.path ? B.path.charAt(0) !== "/" ? `/${B.path}` : B.path : "/";
      this.username = B.username;
      this.password = B.password;
      this.fragment = B.fragment;
    }
    static clone(B) {
      let Q = new A({
        ...B,
        headers: {
          ...B.headers
        }
      });
      if (Q.query) {
        Q.query = iA2(Q.query);
      }
      return Q;
    }
    static isInstance(B) {
      if (!B) {
        return false;
      }
      let Q = B;
      return "method" in Q && "protocol" in Q && "hostname" in Q && "path" in Q && typeof Q.query === "object" && typeof Q.headers === "object";
    }
    clone() {
      return A.clone(this);
    }
  };
  function iA2(A) {
    return Object.keys(A).reduce((B, Q) => {
      let Z = A[Q];
      return {
        ...B,
        [Q]: Array.isArray(Z) ? [...Z] : Z
      };
    }, {});
  }
  mk(iA2, "cloneQuery");
  var hX4 = class {
    static {
      mk(this, "HttpResponse");
    }
    constructor(A) {
      this.statusCode = A.statusCode;
      this.reason = A.reason;
      this.headers = A.headers || {};
      this.body = A.body;
    }
    static isInstance(A) {
      if (!A) {
        return false;
      }
      let B = A;
      return typeof B.statusCode === "number" && typeof B.headers === "object";
    }
  };
  function nA2(A) {
    return /^[a-z0-9][a-z0-9\.\-]*[a-z0-9]$/.test(A);
  }
  mk(nA2, "isValidHostname");
}