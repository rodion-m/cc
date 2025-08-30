(XT8, Jz2) => {
  var {
    defineProperty: hL1,
    getOwnPropertyDescriptor: xb4,
    getOwnPropertyNames: vb4
  } = Object;
  var bb4 = Object.prototype.hasOwnProperty;
  var W_ = (A, B) => hL1(A, "name", {
    value: B,
    configurable: true
  });
  var fb4 = (A, B) => {
    for (var Q in B) {
      hL1(A, Q, {
        get: B[Q],
        enumerable: true
      });
    }
  };
  var hb4 = (A, B, Q, Z) => {
    if (B && typeof B === "object" || typeof B === "function") {
      for (let G of vb4(B)) {
        if (!bb4.call(A, G) && G !== Q) {
          hL1(A, G, {
            get: () => B[G],
            enumerable: !(Z = xb4(B, G)) || Z.enumerable
          });
        }
      }
    }
    return A;
  };
  var gb4 = A => hb4(hL1({}, "__esModule", {
    value: true
  }), A);
  var Gz2 = {};
  fb4(Gz2, {
    Field: () => db4,
    Fields: () => cb4,
    HttpRequest: () => lb4,
    HttpResponse: () => pb4,
    IHttpRequest: () => Yz2.HttpRequest,
    getHttpHandlerExtensionConfiguration: () => ub4,
    isValidHostname: () => Wz2,
    resolveHttpHandlerRuntimeConfig: () => mb4
  });
  Jz2.exports = gb4(Gz2);
  var ub4 = W_(A => {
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
  var mb4 = W_(A => {
    return {
      httpHandler: A.httpHandler()
    };
  }, "resolveHttpHandlerRuntimeConfig");
  var Yz2 = CZ0();
  var db4 = class {
    static {
      W_(this, "Field");
    }
    constructor({
      name: A,
      kind: B = Yz2.FieldPosition.HEADER,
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
  var cb4 = class {
    constructor({
      fields: A = [],
      encoding: B = "utf-8"
    }) {
      this.entries = {};
      A.forEach(this.setField.bind(this));
      this.encoding = B;
    }
    static {
      W_(this, "Fields");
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
  var lb4 = class A {
    static {
      W_(this, "HttpRequest");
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
        Q.query = Iz2(Q.query);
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
  function Iz2(A) {
    return Object.keys(A).reduce((B, Q) => {
      let Z = A[Q];
      return {
        ...B,
        [Q]: Array.isArray(Z) ? [...Z] : Z
      };
    }, {});
  }
  W_(Iz2, "cloneQuery");
  var pb4 = class {
    static {
      W_(this, "HttpResponse");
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
  function Wz2(A) {
    return /^[a-z0-9][a-z0-9\.\-]*[a-z0-9]$/.test(A);
  }
  W_(Wz2, "isValidHostname");
}