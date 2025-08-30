(rK8, TNA) => {
  var {
    defineProperty: eC1,
    getOwnPropertyDescriptor: cL9,
    getOwnPropertyNames: lL9
  } = Object;
  var pL9 = Object.prototype.hasOwnProperty;
  var ey = (A, B) => eC1(A, "name", {
    value: B,
    configurable: true
  });
  var iL9 = (A, B) => {
    for (var Q in B) {
      eC1(A, Q, {
        get: B[Q],
        enumerable: true
      });
    }
  };
  var nL9 = (A, B, Q, Z) => {
    if (B && typeof B === "object" || typeof B === "function") {
      for (let G of lL9(B)) {
        if (!pL9.call(A, G) && G !== Q) {
          eC1(A, G, {
            get: () => B[G],
            enumerable: !(Z = cL9(B, G)) || Z.enumerable
          });
        }
      }
    }
    return A;
  };
  var aL9 = A => nL9(eC1({}, "__esModule", {
    value: true
  }), A);
  var LNA = {};
  iL9(LNA, {
    Field: () => oL9,
    Fields: () => tL9,
    HttpRequest: () => eL9,
    HttpResponse: () => AM9,
    IHttpRequest: () => MNA.HttpRequest,
    getHttpHandlerExtensionConfiguration: () => sL9,
    isValidHostname: () => RNA,
    resolveHttpHandlerRuntimeConfig: () => rL9
  });
  TNA.exports = aL9(LNA);
  var sL9 = ey(A => {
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
  var rL9 = ey(A => {
    return {
      httpHandler: A.httpHandler()
    };
  }, "resolveHttpHandlerRuntimeConfig");
  var MNA = xe1();
  var oL9 = class {
    static {
      ey(this, "Field");
    }
    constructor({
      name: A,
      kind: B = MNA.FieldPosition.HEADER,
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
  var tL9 = class {
    constructor({
      fields: A = [],
      encoding: B = "utf-8"
    }) {
      this.entries = {};
      A.forEach(this.setField.bind(this));
      this.encoding = B;
    }
    static {
      ey(this, "Fields");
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
  var eL9 = class A {
    static {
      ey(this, "HttpRequest");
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
        Q.query = ONA(Q.query);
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
  function ONA(A) {
    return Object.keys(A).reduce((B, Q) => {
      let Z = A[Q];
      return {
        ...B,
        [Q]: Array.isArray(Z) ? [...Z] : Z
      };
    }, {});
  }
  ey(ONA, "cloneQuery");
  var AM9 = class {
    static {
      ey(this, "HttpResponse");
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
  function RNA(A) {
    return /^[a-z0-9][a-z0-9\.\-]*[a-z0-9]$/.test(A);
  }
  ey(RNA, "isValidHostname");
}