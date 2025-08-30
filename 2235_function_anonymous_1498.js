(al8, wh2) => {
  var {
    defineProperty: hP1,
    getOwnPropertyDescriptor: SG6,
    getOwnPropertyNames: jG6
  } = Object;
  var yG6 = Object.prototype.hasOwnProperty;
  var Ax = (A, B) => hP1(A, "name", {
    value: B,
    configurable: true
  });
  var kG6 = (A, B) => {
    for (var Q in B) {
      hP1(A, Q, {
        get: B[Q],
        enumerable: true
      });
    }
  };
  var _G6 = (A, B, Q, Z) => {
    if (B && typeof B === "object" || typeof B === "function") {
      for (let G of jG6(B)) {
        if (!yG6.call(A, G) && G !== Q) {
          hP1(A, G, {
            get: () => B[G],
            enumerable: !(Z = SG6(B, G)) || Z.enumerable
          });
        }
      }
    }
    return A;
  };
  var xG6 = A => _G6(hP1({}, "__esModule", {
    value: true
  }), A);
  var Ch2 = {};
  kG6(Ch2, {
    Field: () => fG6,
    Fields: () => hG6,
    HttpRequest: () => gG6,
    HttpResponse: () => uG6,
    IHttpRequest: () => Uh2.HttpRequest,
    getHttpHandlerExtensionConfiguration: () => vG6,
    isValidHostname: () => $h2,
    resolveHttpHandlerRuntimeConfig: () => bG6
  });
  wh2.exports = xG6(Ch2);
  var vG6 = Ax(A => {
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
  var bG6 = Ax(A => {
    return {
      httpHandler: A.httpHandler()
    };
  }, "resolveHttpHandlerRuntimeConfig");
  var Uh2 = Dh2();
  var fG6 = class {
    static {
      Ax(this, "Field");
    }
    constructor({
      name: A,
      kind: B = Uh2.FieldPosition.HEADER,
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
  var hG6 = class {
    constructor({
      fields: A = [],
      encoding: B = "utf-8"
    }) {
      this.entries = {};
      A.forEach(this.setField.bind(this));
      this.encoding = B;
    }
    static {
      Ax(this, "Fields");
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
  var gG6 = class A {
    static {
      Ax(this, "HttpRequest");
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
        Q.query = Eh2(Q.query);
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
  function Eh2(A) {
    return Object.keys(A).reduce((B, Q) => {
      let Z = A[Q];
      return {
        ...B,
        [Q]: Array.isArray(Z) ? [...Z] : Z
      };
    }, {});
  }
  Ax(Eh2, "cloneQuery");
  var uG6 = class {
    static {
      Ax(this, "HttpResponse");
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
  function $h2(A) {
    return /^[a-z0-9][a-z0-9\.\-]*[a-z0-9]$/.test(A);
  }
  Ax($h2, "isValidHostname");
}