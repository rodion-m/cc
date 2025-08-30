(bF8, zDA) => {
  var {
    defineProperty: gD1,
    getOwnPropertyDescriptor: _V9,
    getOwnPropertyNames: xV9
  } = Object;
  var vV9 = Object.prototype.hasOwnProperty;
  var dy = (A, B) => gD1(A, "name", {
    value: B,
    configurable: true
  });
  var bV9 = (A, B) => {
    for (var Q in B) {
      gD1(A, Q, {
        get: B[Q],
        enumerable: true
      });
    }
  };
  var fV9 = (A, B, Q, Z) => {
    if (B && typeof B === "object" || typeof B === "function") {
      for (let G of xV9(B)) {
        if (!vV9.call(A, G) && G !== Q) {
          gD1(A, G, {
            get: () => B[G],
            enumerable: !(Z = _V9(B, G)) || Z.enumerable
          });
        }
      }
    }
    return A;
  };
  var hV9 = A => fV9(gD1({}, "__esModule", {
    value: true
  }), A);
  var FDA = {};
  bV9(FDA, {
    Field: () => mV9,
    Fields: () => dV9,
    HttpRequest: () => cV9,
    HttpResponse: () => lV9,
    IHttpRequest: () => VDA.HttpRequest,
    getHttpHandlerExtensionConfiguration: () => gV9,
    isValidHostname: () => HDA,
    resolveHttpHandlerRuntimeConfig: () => uV9
  });
  zDA.exports = hV9(FDA);
  var gV9 = dy(A => {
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
  var uV9 = dy(A => {
    return {
      httpHandler: A.httpHandler()
    };
  }, "resolveHttpHandlerRuntimeConfig");
  var VDA = XDA();
  var mV9 = class {
    static {
      dy(this, "Field");
    }
    constructor({
      name: A,
      kind: B = VDA.FieldPosition.HEADER,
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
  var dV9 = class {
    constructor({
      fields: A = [],
      encoding: B = "utf-8"
    }) {
      this.entries = {};
      A.forEach(this.setField.bind(this));
      this.encoding = B;
    }
    static {
      dy(this, "Fields");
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
  var cV9 = class A {
    static {
      dy(this, "HttpRequest");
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
        Q.query = KDA(Q.query);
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
  function KDA(A) {
    return Object.keys(A).reduce((B, Q) => {
      let Z = A[Q];
      return {
        ...B,
        [Q]: Array.isArray(Z) ? [...Z] : Z
      };
    }, {});
  }
  dy(KDA, "cloneQuery");
  var lV9 = class {
    static {
      dy(this, "HttpResponse");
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
  function HDA(A) {
    return /^[a-z0-9][a-z0-9\.\-]*[a-z0-9]$/.test(A);
  }
  dy(HDA, "isValidHostname");
}