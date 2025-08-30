(ZF8, CHA) => {
  var {
    defineProperty: RD1,
    getOwnPropertyDescriptor: pJ9,
    getOwnPropertyNames: iJ9
  } = Object;
  var nJ9 = Object.prototype.hasOwnProperty;
  var gy = (A, B) => RD1(A, "name", {
    value: B,
    configurable: true
  });
  var aJ9 = (A, B) => {
    for (var Q in B) {
      RD1(A, Q, {
        get: B[Q],
        enumerable: true
      });
    }
  };
  var sJ9 = (A, B, Q, Z) => {
    if (B && typeof B === "object" || typeof B === "function") {
      for (let G of iJ9(B)) {
        if (!nJ9.call(A, G) && G !== Q) {
          RD1(A, G, {
            get: () => B[G],
            enumerable: !(Z = pJ9(B, G)) || Z.enumerable
          });
        }
      }
    }
    return A;
  };
  var rJ9 = A => sJ9(RD1({}, "__esModule", {
    value: true
  }), A);
  var KHA = {};
  aJ9(KHA, {
    Field: () => eJ9,
    Fields: () => AX9,
    HttpRequest: () => BX9,
    HttpResponse: () => QX9,
    IHttpRequest: () => HHA.HttpRequest,
    getHttpHandlerExtensionConfiguration: () => oJ9,
    isValidHostname: () => DHA,
    resolveHttpHandlerRuntimeConfig: () => tJ9
  });
  CHA.exports = rJ9(KHA);
  var oJ9 = gy(A => {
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
  var tJ9 = gy(A => {
    return {
      httpHandler: A.httpHandler()
    };
  }, "resolveHttpHandlerRuntimeConfig");
  var HHA = go1();
  var eJ9 = class {
    static {
      gy(this, "Field");
    }
    constructor({
      name: A,
      kind: B = HHA.FieldPosition.HEADER,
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
  var AX9 = class {
    constructor({
      fields: A = [],
      encoding: B = "utf-8"
    }) {
      this.entries = {};
      A.forEach(this.setField.bind(this));
      this.encoding = B;
    }
    static {
      gy(this, "Fields");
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
  var BX9 = class A {
    static {
      gy(this, "HttpRequest");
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
        Q.query = zHA(Q.query);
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
  function zHA(A) {
    return Object.keys(A).reduce((B, Q) => {
      let Z = A[Q];
      return {
        ...B,
        [Q]: Array.isArray(Z) ? [...Z] : Z
      };
    }, {});
  }
  gy(zHA, "cloneQuery");
  var QX9 = class {
    static {
      gy(this, "HttpResponse");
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
  function DHA(A) {
    return /^[a-z0-9][a-z0-9\.\-]*[a-z0-9]$/.test(A);
  }
  gy(DHA, "isValidHostname");
}