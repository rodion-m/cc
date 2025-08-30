(kK8, VqA) => {
  var {
    defineProperty: gC1,
    getOwnPropertyDescriptor: Lq9,
    getOwnPropertyNames: Mq9
  } = Object;
  var Oq9 = Object.prototype.hasOwnProperty;
  var ty = (A, B) => gC1(A, "name", {
    value: B,
    configurable: true
  });
  var Rq9 = (A, B) => {
    for (var Q in B) {
      gC1(A, Q, {
        get: B[Q],
        enumerable: true
      });
    }
  };
  var Tq9 = (A, B, Q, Z) => {
    if (B && typeof B === "object" || typeof B === "function") {
      for (let G of Mq9(B)) {
        if (!Oq9.call(A, G) && G !== Q) {
          gC1(A, G, {
            get: () => B[G],
            enumerable: !(Z = Lq9(B, G)) || Z.enumerable
          });
        }
      }
    }
    return A;
  };
  var Pq9 = A => Tq9(gC1({}, "__esModule", {
    value: true
  }), A);
  var WqA = {};
  Rq9(WqA, {
    Field: () => yq9,
    Fields: () => kq9,
    HttpRequest: () => _q9,
    HttpResponse: () => xq9,
    IHttpRequest: () => JqA.HttpRequest,
    getHttpHandlerExtensionConfiguration: () => Sq9,
    isValidHostname: () => FqA,
    resolveHttpHandlerRuntimeConfig: () => jq9
  });
  VqA.exports = Pq9(WqA);
  var Sq9 = ty(A => {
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
  var jq9 = ty(A => {
    return {
      httpHandler: A.httpHandler()
    };
  }, "resolveHttpHandlerRuntimeConfig");
  var JqA = IqA();
  var yq9 = class {
    static {
      ty(this, "Field");
    }
    constructor({
      name: A,
      kind: B = JqA.FieldPosition.HEADER,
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
  var kq9 = class {
    constructor({
      fields: A = [],
      encoding: B = "utf-8"
    }) {
      this.entries = {};
      A.forEach(this.setField.bind(this));
      this.encoding = B;
    }
    static {
      ty(this, "Fields");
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
  var _q9 = class A {
    static {
      ty(this, "HttpRequest");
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
        Q.query = XqA(Q.query);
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
  function XqA(A) {
    return Object.keys(A).reduce((B, Q) => {
      let Z = A[Q];
      return {
        ...B,
        [Q]: Array.isArray(Z) ? [...Z] : Z
      };
    }, {});
  }
  ty(XqA, "cloneQuery");
  var xq9 = class {
    static {
      ty(this, "HttpResponse");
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
  function FqA(A) {
    return /^[a-z0-9][a-z0-9\.\-]*[a-z0-9]$/.test(A);
  }
  ty(FqA, "isValidHostname");
}