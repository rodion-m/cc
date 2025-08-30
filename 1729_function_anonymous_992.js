(SU8, zmA) => {
  var {
    defineProperty: B$1,
    getOwnPropertyDescriptor: io9,
    getOwnPropertyNames: no9
  } = Object;
  var ao9 = Object.prototype.hasOwnProperty;
  var Kk = (A, B) => B$1(A, "name", {
    value: B,
    configurable: true
  });
  var so9 = (A, B) => {
    for (var Q in B) {
      B$1(A, Q, {
        get: B[Q],
        enumerable: true
      });
    }
  };
  var ro9 = (A, B, Q, Z) => {
    if (B && typeof B === "object" || typeof B === "function") {
      for (let G of no9(B)) {
        if (!ao9.call(A, G) && G !== Q) {
          B$1(A, G, {
            get: () => B[G],
            enumerable: !(Z = io9(B, G)) || Z.enumerable
          });
        }
      }
    }
    return A;
  };
  var oo9 = A => ro9(B$1({}, "__esModule", {
    value: true
  }), A);
  var FmA = {};
  so9(FmA, {
    Field: () => At9,
    Fields: () => Bt9,
    HttpRequest: () => Qt9,
    HttpResponse: () => Zt9,
    IHttpRequest: () => VmA.HttpRequest,
    getHttpHandlerExtensionConfiguration: () => to9,
    isValidHostname: () => HmA,
    resolveHttpHandlerRuntimeConfig: () => eo9
  });
  zmA.exports = oo9(FmA);
  var to9 = Kk(A => {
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
  var eo9 = Kk(A => {
    return {
      httpHandler: A.httpHandler()
    };
  }, "resolveHttpHandlerRuntimeConfig");
  var VmA = L20();
  var At9 = class {
    static {
      Kk(this, "Field");
    }
    constructor({
      name: A,
      kind: B = VmA.FieldPosition.HEADER,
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
  var Bt9 = class {
    constructor({
      fields: A = [],
      encoding: B = "utf-8"
    }) {
      this.entries = {};
      A.forEach(this.setField.bind(this));
      this.encoding = B;
    }
    static {
      Kk(this, "Fields");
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
  var Qt9 = class A {
    static {
      Kk(this, "HttpRequest");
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
        Q.query = KmA(Q.query);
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
  function KmA(A) {
    return Object.keys(A).reduce((B, Q) => {
      let Z = A[Q];
      return {
        ...B,
        [Q]: Array.isArray(Z) ? [...Z] : Z
      };
    }, {});
  }
  Kk(KmA, "cloneQuery");
  var Zt9 = class {
    static {
      Kk(this, "HttpResponse");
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
  function HmA(A) {
    return /^[a-z0-9][a-z0-9\.\-]*[a-z0-9]$/.test(A);
  }
  Kk(HmA, "isValidHostname");
}