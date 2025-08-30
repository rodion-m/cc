(NC8, mvA) => {
  var {
    defineProperty: YE1,
    getOwnPropertyDescriptor: Ul9,
    getOwnPropertyNames: El9
  } = Object;
  var $l9 = Object.prototype.hasOwnProperty;
  var Wk = (A, B) => YE1(A, "name", {
    value: B,
    configurable: true
  });
  var wl9 = (A, B) => {
    for (var Q in B) {
      YE1(A, Q, {
        get: B[Q],
        enumerable: true
      });
    }
  };
  var ql9 = (A, B, Q, Z) => {
    if (B && typeof B === "object" || typeof B === "function") {
      for (let G of El9(B)) {
        if (!$l9.call(A, G) && G !== Q) {
          YE1(A, G, {
            get: () => B[G],
            enumerable: !(Z = Ul9(B, G)) || Z.enumerable
          });
        }
      }
    }
    return A;
  };
  var Nl9 = A => ql9(YE1({}, "__esModule", {
    value: true
  }), A);
  var fvA = {};
  wl9(fvA, {
    Field: () => Ol9,
    Fields: () => Rl9,
    HttpRequest: () => Tl9,
    HttpResponse: () => Pl9,
    IHttpRequest: () => hvA.HttpRequest,
    getHttpHandlerExtensionConfiguration: () => Ll9,
    isValidHostname: () => uvA,
    resolveHttpHandlerRuntimeConfig: () => Ml9
  });
  mvA.exports = Nl9(fvA);
  var Ll9 = Wk(A => {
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
  var Ml9 = Wk(A => {
    return {
      httpHandler: A.httpHandler()
    };
  }, "resolveHttpHandlerRuntimeConfig");
  var hvA = bvA();
  var Ol9 = class {
    static {
      Wk(this, "Field");
    }
    constructor({
      name: A,
      kind: B = hvA.FieldPosition.HEADER,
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
  var Rl9 = class {
    constructor({
      fields: A = [],
      encoding: B = "utf-8"
    }) {
      this.entries = {};
      A.forEach(this.setField.bind(this));
      this.encoding = B;
    }
    static {
      Wk(this, "Fields");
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
  var Tl9 = class A {
    static {
      Wk(this, "HttpRequest");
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
        Q.query = gvA(Q.query);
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
  function gvA(A) {
    return Object.keys(A).reduce((B, Q) => {
      let Z = A[Q];
      return {
        ...B,
        [Q]: Array.isArray(Z) ? [...Z] : Z
      };
    }, {});
  }
  Wk(gvA, "cloneQuery");
  var Pl9 = class {
    static {
      Wk(this, "HttpResponse");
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
  function uvA(A) {
    return /^[a-z0-9][a-z0-9\.\-]*[a-z0-9]$/.test(A);
  }
  Wk(uvA, "isValidHostname");
}