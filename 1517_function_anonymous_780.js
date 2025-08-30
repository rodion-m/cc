(tX8, ZHA) => {
  var {
    defineProperty: LD1,
    getOwnPropertyDescriptor: RJ9,
    getOwnPropertyNames: TJ9
  } = Object;
  var PJ9 = Object.prototype.hasOwnProperty;
  var hy = (A, B) => LD1(A, "name", {
    value: B,
    configurable: true
  });
  var SJ9 = (A, B) => {
    for (var Q in B) {
      LD1(A, Q, {
        get: B[Q],
        enumerable: true
      });
    }
  };
  var jJ9 = (A, B, Q, Z) => {
    if (B && typeof B === "object" || typeof B === "function") {
      for (let G of TJ9(B)) {
        if (!PJ9.call(A, G) && G !== Q) {
          LD1(A, G, {
            get: () => B[G],
            enumerable: !(Z = RJ9(B, G)) || Z.enumerable
          });
        }
      }
    }
    return A;
  };
  var yJ9 = A => jJ9(LD1({}, "__esModule", {
    value: true
  }), A);
  var eKA = {};
  SJ9(eKA, {
    Field: () => xJ9,
    Fields: () => vJ9,
    HttpRequest: () => bJ9,
    HttpResponse: () => fJ9,
    IHttpRequest: () => AHA.HttpRequest,
    getHttpHandlerExtensionConfiguration: () => kJ9,
    isValidHostname: () => QHA,
    resolveHttpHandlerRuntimeConfig: () => _J9
  });
  ZHA.exports = yJ9(eKA);
  var kJ9 = hy(A => {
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
  var _J9 = hy(A => {
    return {
      httpHandler: A.httpHandler()
    };
  }, "resolveHttpHandlerRuntimeConfig");
  var AHA = tKA();
  var xJ9 = class {
    static {
      hy(this, "Field");
    }
    constructor({
      name: A,
      kind: B = AHA.FieldPosition.HEADER,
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
  var vJ9 = class {
    constructor({
      fields: A = [],
      encoding: B = "utf-8"
    }) {
      this.entries = {};
      A.forEach(this.setField.bind(this));
      this.encoding = B;
    }
    static {
      hy(this, "Fields");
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
  var bJ9 = class A {
    static {
      hy(this, "HttpRequest");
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
        Q.query = BHA(Q.query);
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
  function BHA(A) {
    return Object.keys(A).reduce((B, Q) => {
      let Z = A[Q];
      return {
        ...B,
        [Q]: Array.isArray(Z) ? [...Z] : Z
      };
    }, {});
  }
  hy(BHA, "cloneQuery");
  var fJ9 = class {
    static {
      hy(this, "HttpResponse");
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
  function QHA(A) {
    return /^[a-z0-9][a-z0-9\.\-]*[a-z0-9]$/.test(A);
  }
  hy(QHA, "isValidHostname");
}