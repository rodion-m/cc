(ic8, Z_2) => {
  var {
    defineProperty: dT1,
    getOwnPropertyDescriptor: d96,
    getOwnPropertyNames: c96
  } = Object;
  var l96 = Object.prototype.hasOwnProperty;
  var s_ = (A, B) => dT1(A, "name", {
    value: B,
    configurable: true
  });
  var p96 = (A, B) => {
    for (var Q in B) {
      dT1(A, Q, {
        get: B[Q],
        enumerable: true
      });
    }
  };
  var i96 = (A, B, Q, Z) => {
    if (B && typeof B === "object" || typeof B === "function") {
      for (let G of c96(B)) {
        if (!l96.call(A, G) && G !== Q) {
          dT1(A, G, {
            get: () => B[G],
            enumerable: !(Z = d96(B, G)) || Z.enumerable
          });
        }
      }
    }
    return A;
  };
  var n96 = A => i96(dT1({}, "__esModule", {
    value: true
  }), A);
  var ek2 = {};
  p96(ek2, {
    Field: () => r96,
    Fields: () => o96,
    HttpRequest: () => t96,
    HttpResponse: () => e96,
    IHttpRequest: () => A_2.HttpRequest,
    getHttpHandlerExtensionConfiguration: () => a96,
    isValidHostname: () => Q_2,
    resolveHttpHandlerRuntimeConfig: () => s96
  });
  Z_2.exports = n96(ek2);
  var a96 = s_(A => {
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
  var s96 = s_(A => {
    return {
      httpHandler: A.httpHandler()
    };
  }, "resolveHttpHandlerRuntimeConfig");
  var A_2 = tk2();
  var r96 = class {
    static {
      s_(this, "Field");
    }
    constructor({
      name: A,
      kind: B = A_2.FieldPosition.HEADER,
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
  var o96 = class {
    constructor({
      fields: A = [],
      encoding: B = "utf-8"
    }) {
      this.entries = {};
      A.forEach(this.setField.bind(this));
      this.encoding = B;
    }
    static {
      s_(this, "Fields");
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
  var t96 = class A {
    static {
      s_(this, "HttpRequest");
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
        Q.query = B_2(Q.query);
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
  function B_2(A) {
    return Object.keys(A).reduce((B, Q) => {
      let Z = A[Q];
      return {
        ...B,
        [Q]: Array.isArray(Z) ? [...Z] : Z
      };
    }, {});
  }
  s_(B_2, "cloneQuery");
  var e96 = class {
    static {
      s_(this, "HttpResponse");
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
  function Q_2(A) {
    return /^[a-z0-9][a-z0-9\.\-]*[a-z0-9]$/.test(A);
  }
  s_(Q_2, "isValidHostname");
}