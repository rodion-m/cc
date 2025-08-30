(jM8, vZ2) => {
  var {
    defineProperty: jN1,
    getOwnPropertyDescriptor: GL4,
    getOwnPropertyNames: YL4
  } = Object;
  var IL4 = Object.prototype.hasOwnProperty;
  var tk = (A, B) => jN1(A, "name", {
    value: B,
    configurable: true
  });
  var WL4 = (A, B) => {
    for (var Q in B) {
      jN1(A, Q, {
        get: B[Q],
        enumerable: true
      });
    }
  };
  var JL4 = (A, B, Q, Z) => {
    if (B && typeof B === "object" || typeof B === "function") {
      for (let G of YL4(B)) {
        if (!IL4.call(A, G) && G !== Q) {
          jN1(A, G, {
            get: () => B[G],
            enumerable: !(Z = GL4(B, G)) || Z.enumerable
          });
        }
      }
    }
    return A;
  };
  var XL4 = A => JL4(jN1({}, "__esModule", {
    value: true
  }), A);
  var yZ2 = {};
  WL4(yZ2, {
    Field: () => KL4,
    Fields: () => HL4,
    HttpRequest: () => zL4,
    HttpResponse: () => DL4,
    IHttpRequest: () => kZ2.HttpRequest,
    getHttpHandlerExtensionConfiguration: () => FL4,
    isValidHostname: () => xZ2,
    resolveHttpHandlerRuntimeConfig: () => VL4
  });
  vZ2.exports = XL4(yZ2);
  var FL4 = tk(A => {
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
  var VL4 = tk(A => {
    return {
      httpHandler: A.httpHandler()
    };
  }, "resolveHttpHandlerRuntimeConfig");
  var kZ2 = r80();
  var KL4 = class {
    static {
      tk(this, "Field");
    }
    constructor({
      name: A,
      kind: B = kZ2.FieldPosition.HEADER,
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
  var HL4 = class {
    constructor({
      fields: A = [],
      encoding: B = "utf-8"
    }) {
      this.entries = {};
      A.forEach(this.setField.bind(this));
      this.encoding = B;
    }
    static {
      tk(this, "Fields");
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
  var zL4 = class A {
    static {
      tk(this, "HttpRequest");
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
        Q.query = _Z2(Q.query);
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
  function _Z2(A) {
    return Object.keys(A).reduce((B, Q) => {
      let Z = A[Q];
      return {
        ...B,
        [Q]: Array.isArray(Z) ? [...Z] : Z
      };
    }, {});
  }
  tk(_Z2, "cloneQuery");
  var DL4 = class {
    static {
      tk(this, "HttpResponse");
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
  function xZ2(A) {
    return /^[a-z0-9][a-z0-9\.\-]*[a-z0-9]$/.test(A);
  }
  tk(xZ2, "isValidHostname");
}