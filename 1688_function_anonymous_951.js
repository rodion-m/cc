(WC8, sxA) => {
  var {
    defineProperty: eU1,
    getOwnPropertyDescriptor: Cd9,
    getOwnPropertyNames: Ud9
  } = Object;
  var Ed9 = Object.prototype.hasOwnProperty;
  var Ik = (A, B) => eU1(A, "name", {
    value: B,
    configurable: true
  });
  var $d9 = (A, B) => {
    for (var Q in B) {
      eU1(A, Q, {
        get: B[Q],
        enumerable: true
      });
    }
  };
  var wd9 = (A, B, Q, Z) => {
    if (B && typeof B === "object" || typeof B === "function") {
      for (let G of Ud9(B)) {
        if (!Ed9.call(A, G) && G !== Q) {
          eU1(A, G, {
            get: () => B[G],
            enumerable: !(Z = Cd9(B, G)) || Z.enumerable
          });
        }
      }
    }
    return A;
  };
  var qd9 = A => wd9(eU1({}, "__esModule", {
    value: true
  }), A);
  var pxA = {};
  $d9(pxA, {
    Field: () => Md9,
    Fields: () => Od9,
    HttpRequest: () => Rd9,
    HttpResponse: () => Td9,
    IHttpRequest: () => ixA.HttpRequest,
    getHttpHandlerExtensionConfiguration: () => Nd9,
    isValidHostname: () => axA,
    resolveHttpHandlerRuntimeConfig: () => Ld9
  });
  sxA.exports = qd9(pxA);
  var Nd9 = Ik(A => {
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
  var Ld9 = Ik(A => {
    return {
      httpHandler: A.httpHandler()
    };
  }, "resolveHttpHandlerRuntimeConfig");
  var ixA = OA0();
  var Md9 = class {
    static {
      Ik(this, "Field");
    }
    constructor({
      name: A,
      kind: B = ixA.FieldPosition.HEADER,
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
  var Od9 = class {
    constructor({
      fields: A = [],
      encoding: B = "utf-8"
    }) {
      this.entries = {};
      A.forEach(this.setField.bind(this));
      this.encoding = B;
    }
    static {
      Ik(this, "Fields");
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
  var Rd9 = class A {
    static {
      Ik(this, "HttpRequest");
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
        Q.query = nxA(Q.query);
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
  function nxA(A) {
    return Object.keys(A).reduce((B, Q) => {
      let Z = A[Q];
      return {
        ...B,
        [Q]: Array.isArray(Z) ? [...Z] : Z
      };
    }, {});
  }
  Ik(nxA, "cloneQuery");
  var Td9 = class {
    static {
      Ik(this, "HttpResponse");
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
  function axA(A) {
    return /^[a-z0-9][a-z0-9\.\-]*[a-z0-9]$/.test(A);
  }
  Ik(axA, "isValidHostname");
}