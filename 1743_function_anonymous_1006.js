(ZE8, bcA) => {
  var {
    defineProperty: $$1,
    getOwnPropertyDescriptor: n14,
    getOwnPropertyNames: a14
  } = Object;
  var s14 = Object.prototype.hasOwnProperty;
  var zk = (A, B) => $$1(A, "name", {
    value: B,
    configurable: true
  });
  var r14 = (A, B) => {
    for (var Q in B) {
      $$1(A, Q, {
        get: B[Q],
        enumerable: true
      });
    }
  };
  var o14 = (A, B, Q, Z) => {
    if (B && typeof B === "object" || typeof B === "function") {
      for (let G of a14(B)) {
        if (!s14.call(A, G) && G !== Q) {
          $$1(A, G, {
            get: () => B[G],
            enumerable: !(Z = n14(B, G)) || Z.enumerable
          });
        }
      }
    }
    return A;
  };
  var t14 = A => o14($$1({}, "__esModule", {
    value: true
  }), A);
  var kcA = {};
  r14(kcA, {
    Field: () => B04,
    Fields: () => Q04,
    HttpRequest: () => Z04,
    HttpResponse: () => G04,
    IHttpRequest: () => _cA.HttpRequest,
    getHttpHandlerExtensionConfiguration: () => e14,
    isValidHostname: () => vcA,
    resolveHttpHandlerRuntimeConfig: () => A04
  });
  bcA.exports = t14(kcA);
  var e14 = zk(A => {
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
  var A04 = zk(A => {
    return {
      httpHandler: A.httpHandler()
    };
  }, "resolveHttpHandlerRuntimeConfig");
  var _cA = c20();
  var B04 = class {
    static {
      zk(this, "Field");
    }
    constructor({
      name: A,
      kind: B = _cA.FieldPosition.HEADER,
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
  var Q04 = class {
    constructor({
      fields: A = [],
      encoding: B = "utf-8"
    }) {
      this.entries = {};
      A.forEach(this.setField.bind(this));
      this.encoding = B;
    }
    static {
      zk(this, "Fields");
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
  var Z04 = class A {
    static {
      zk(this, "HttpRequest");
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
        Q.query = xcA(Q.query);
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
  function xcA(A) {
    return Object.keys(A).reduce((B, Q) => {
      let Z = A[Q];
      return {
        ...B,
        [Q]: Array.isArray(Z) ? [...Z] : Z
      };
    }, {});
  }
  zk(xcA, "cloneQuery");
  var G04 = class {
    static {
      zk(this, "HttpResponse");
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
  function vcA(A) {
    return /^[a-z0-9][a-z0-9\.\-]*[a-z0-9]$/.test(A);
  }
  zk(vcA, "isValidHostname");
}