(bC8, dbA) => {
  var {
    defineProperty: UE1,
    getOwnPropertyDescriptor: lp9,
    getOwnPropertyNames: pp9
  } = Object;
  var ip9 = Object.prototype.hasOwnProperty;
  var Xk = (A, B) => UE1(A, "name", {
    value: B,
    configurable: true
  });
  var np9 = (A, B) => {
    for (var Q in B) {
      UE1(A, Q, {
        get: B[Q],
        enumerable: true
      });
    }
  };
  var ap9 = (A, B, Q, Z) => {
    if (B && typeof B === "object" || typeof B === "function") {
      for (let G of pp9(B)) {
        if (!ip9.call(A, G) && G !== Q) {
          UE1(A, G, {
            get: () => B[G],
            enumerable: !(Z = lp9(B, G)) || Z.enumerable
          });
        }
      }
    }
    return A;
  };
  var sp9 = A => ap9(UE1({}, "__esModule", {
    value: true
  }), A);
  var hbA = {};
  np9(hbA, {
    Field: () => tp9,
    Fields: () => ep9,
    HttpRequest: () => Ai9,
    HttpResponse: () => Bi9,
    IHttpRequest: () => gbA.HttpRequest,
    getHttpHandlerExtensionConfiguration: () => rp9,
    isValidHostname: () => mbA,
    resolveHttpHandlerRuntimeConfig: () => op9
  });
  dbA.exports = sp9(hbA);
  var rp9 = Xk(A => {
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
  var op9 = Xk(A => {
    return {
      httpHandler: A.httpHandler()
    };
  }, "resolveHttpHandlerRuntimeConfig");
  var gbA = fbA();
  var tp9 = class {
    static {
      Xk(this, "Field");
    }
    constructor({
      name: A,
      kind: B = gbA.FieldPosition.HEADER,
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
  var ep9 = class {
    constructor({
      fields: A = [],
      encoding: B = "utf-8"
    }) {
      this.entries = {};
      A.forEach(this.setField.bind(this));
      this.encoding = B;
    }
    static {
      Xk(this, "Fields");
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
  var Ai9 = class A {
    static {
      Xk(this, "HttpRequest");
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
        Q.query = ubA(Q.query);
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
  function ubA(A) {
    return Object.keys(A).reduce((B, Q) => {
      let Z = A[Q];
      return {
        ...B,
        [Q]: Array.isArray(Z) ? [...Z] : Z
      };
    }, {});
  }
  Xk(ubA, "cloneQuery");
  var Bi9 = class {
    static {
      Xk(this, "HttpResponse");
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
  function mbA(A) {
    return /^[a-z0-9][a-z0-9\.\-]*[a-z0-9]$/.test(A);
  }
  Xk(mbA, "isValidHostname");
}