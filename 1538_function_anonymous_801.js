(OF8, jzA) => {
  var {
    defineProperty: xD1,
    getOwnPropertyDescriptor: PF9,
    getOwnPropertyNames: SF9
  } = Object;
  var jF9 = Object.prototype.hasOwnProperty;
  var my = (A, B) => xD1(A, "name", {
    value: B,
    configurable: true
  });
  var yF9 = (A, B) => {
    for (var Q in B) {
      xD1(A, Q, {
        get: B[Q],
        enumerable: true
      });
    }
  };
  var kF9 = (A, B, Q, Z) => {
    if (B && typeof B === "object" || typeof B === "function") {
      for (let G of SF9(B)) {
        if (!jF9.call(A, G) && G !== Q) {
          xD1(A, G, {
            get: () => B[G],
            enumerable: !(Z = PF9(B, G)) || Z.enumerable
          });
        }
      }
    }
    return A;
  };
  var _F9 = A => kF9(xD1({}, "__esModule", {
    value: true
  }), A);
  var RzA = {};
  yF9(RzA, {
    Field: () => bF9,
    Fields: () => fF9,
    HttpRequest: () => hF9,
    HttpResponse: () => gF9,
    IHttpRequest: () => TzA.HttpRequest,
    getHttpHandlerExtensionConfiguration: () => xF9,
    isValidHostname: () => SzA,
    resolveHttpHandlerRuntimeConfig: () => vF9
  });
  jzA.exports = _F9(RzA);
  var xF9 = my(A => {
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
  var vF9 = my(A => {
    return {
      httpHandler: A.httpHandler()
    };
  }, "resolveHttpHandlerRuntimeConfig");
  var TzA = OzA();
  var bF9 = class {
    static {
      my(this, "Field");
    }
    constructor({
      name: A,
      kind: B = TzA.FieldPosition.HEADER,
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
  var fF9 = class {
    constructor({
      fields: A = [],
      encoding: B = "utf-8"
    }) {
      this.entries = {};
      A.forEach(this.setField.bind(this));
      this.encoding = B;
    }
    static {
      my(this, "Fields");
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
  var hF9 = class A {
    static {
      my(this, "HttpRequest");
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
        Q.query = PzA(Q.query);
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
  function PzA(A) {
    return Object.keys(A).reduce((B, Q) => {
      let Z = A[Q];
      return {
        ...B,
        [Q]: Array.isArray(Z) ? [...Z] : Z
      };
    }, {});
  }
  my(PzA, "cloneQuery");
  var gF9 = class {
    static {
      my(this, "HttpResponse");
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
  function SzA(A) {
    return /^[a-z0-9][a-z0-9\.\-]*[a-z0-9]$/.test(A);
  }
  my(SzA, "isValidHostname");
}