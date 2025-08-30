(SC8, KbA) => {
  var {
    defineProperty: VE1,
    getOwnPropertyDescriptor: Bp9,
    getOwnPropertyNames: Qp9
  } = Object;
  var Zp9 = Object.prototype.hasOwnProperty;
  var Jk = (A, B) => VE1(A, "name", {
    value: B,
    configurable: true
  });
  var Gp9 = (A, B) => {
    for (var Q in B) {
      VE1(A, Q, {
        get: B[Q],
        enumerable: true
      });
    }
  };
  var Yp9 = (A, B, Q, Z) => {
    if (B && typeof B === "object" || typeof B === "function") {
      for (let G of Qp9(B)) {
        if (!Zp9.call(A, G) && G !== Q) {
          VE1(A, G, {
            get: () => B[G],
            enumerable: !(Z = Bp9(B, G)) || Z.enumerable
          });
        }
      }
    }
    return A;
  };
  var Ip9 = A => Yp9(VE1({}, "__esModule", {
    value: true
  }), A);
  var JbA = {};
  Gp9(JbA, {
    Field: () => Xp9,
    Fields: () => Fp9,
    HttpRequest: () => Vp9,
    HttpResponse: () => Kp9,
    IHttpRequest: () => XbA.HttpRequest,
    getHttpHandlerExtensionConfiguration: () => Wp9,
    isValidHostname: () => VbA,
    resolveHttpHandlerRuntimeConfig: () => Jp9
  });
  KbA.exports = Ip9(JbA);
  var Wp9 = Jk(A => {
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
  var Jp9 = Jk(A => {
    return {
      httpHandler: A.httpHandler()
    };
  }, "resolveHttpHandlerRuntimeConfig");
  var XbA = WbA();
  var Xp9 = class {
    static {
      Jk(this, "Field");
    }
    constructor({
      name: A,
      kind: B = XbA.FieldPosition.HEADER,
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
  var Fp9 = class {
    constructor({
      fields: A = [],
      encoding: B = "utf-8"
    }) {
      this.entries = {};
      A.forEach(this.setField.bind(this));
      this.encoding = B;
    }
    static {
      Jk(this, "Fields");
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
  var Vp9 = class A {
    static {
      Jk(this, "HttpRequest");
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
        Q.query = FbA(Q.query);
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
  function FbA(A) {
    return Object.keys(A).reduce((B, Q) => {
      let Z = A[Q];
      return {
        ...B,
        [Q]: Array.isArray(Z) ? [...Z] : Z
      };
    }, {});
  }
  Jk(FbA, "cloneQuery");
  var Kp9 = class {
    static {
      Jk(this, "HttpResponse");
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
  function VbA(A) {
    return /^[a-z0-9][a-z0-9\.\-]*[a-z0-9]$/.test(A);
  }
  Jk(VbA, "isValidHostname");
}