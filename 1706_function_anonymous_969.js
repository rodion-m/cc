(dC8, kfA) => {
  var {
    defineProperty: LE1,
    getOwnPropertyDescriptor: Hi9,
    getOwnPropertyNames: zi9
  } = Object;
  var Di9 = Object.prototype.hasOwnProperty;
  var Fk = (A, B) => LE1(A, "name", {
    value: B,
    configurable: true
  });
  var Ci9 = (A, B) => {
    for (var Q in B) {
      LE1(A, Q, {
        get: B[Q],
        enumerable: true
      });
    }
  };
  var Ui9 = (A, B, Q, Z) => {
    if (B && typeof B === "object" || typeof B === "function") {
      for (let G of zi9(B)) {
        if (!Di9.call(A, G) && G !== Q) {
          LE1(A, G, {
            get: () => B[G],
            enumerable: !(Z = Hi9(B, G)) || Z.enumerable
          });
        }
      }
    }
    return A;
  };
  var Ei9 = A => Ui9(LE1({}, "__esModule", {
    value: true
  }), A);
  var PfA = {};
  Ci9(PfA, {
    Field: () => qi9,
    Fields: () => Ni9,
    HttpRequest: () => Li9,
    HttpResponse: () => Mi9,
    IHttpRequest: () => SfA.HttpRequest,
    getHttpHandlerExtensionConfiguration: () => $i9,
    isValidHostname: () => yfA,
    resolveHttpHandlerRuntimeConfig: () => wi9
  });
  kfA.exports = Ei9(PfA);
  var $i9 = Fk(A => {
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
  var wi9 = Fk(A => {
    return {
      httpHandler: A.httpHandler()
    };
  }, "resolveHttpHandlerRuntimeConfig");
  var SfA = lA0();
  var qi9 = class {
    static {
      Fk(this, "Field");
    }
    constructor({
      name: A,
      kind: B = SfA.FieldPosition.HEADER,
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
  var Ni9 = class {
    constructor({
      fields: A = [],
      encoding: B = "utf-8"
    }) {
      this.entries = {};
      A.forEach(this.setField.bind(this));
      this.encoding = B;
    }
    static {
      Fk(this, "Fields");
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
  var Li9 = class A {
    static {
      Fk(this, "HttpRequest");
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
        Q.query = jfA(Q.query);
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
  function jfA(A) {
    return Object.keys(A).reduce((B, Q) => {
      let Z = A[Q];
      return {
        ...B,
        [Q]: Array.isArray(Z) ? [...Z] : Z
      };
    }, {});
  }
  Fk(jfA, "cloneQuery");
  var Mi9 = class {
    static {
      Fk(this, "HttpResponse");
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
  function yfA(A) {
    return /^[a-z0-9][a-z0-9\.\-]*[a-z0-9]$/.test(A);
  }
  Fk(yfA, "isValidHostname");
}