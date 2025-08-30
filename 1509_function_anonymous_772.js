(mX8, IKA) => {
  var {
    defineProperty: FD1,
    getOwnPropertyDescriptor: QW9,
    getOwnPropertyNames: ZW9
  } = Object;
  var GW9 = Object.prototype.hasOwnProperty;
  var fy = (A, B) => FD1(A, "name", {
    value: B,
    configurable: true
  });
  var YW9 = (A, B) => {
    for (var Q in B) {
      FD1(A, Q, {
        get: B[Q],
        enumerable: true
      });
    }
  };
  var IW9 = (A, B, Q, Z) => {
    if (B && typeof B === "object" || typeof B === "function") {
      for (let G of ZW9(B)) {
        if (!GW9.call(A, G) && G !== Q) {
          FD1(A, G, {
            get: () => B[G],
            enumerable: !(Z = QW9(B, G)) || Z.enumerable
          });
        }
      }
    }
    return A;
  };
  var WW9 = A => IW9(FD1({}, "__esModule", {
    value: true
  }), A);
  var QKA = {};
  YW9(QKA, {
    Field: () => FW9,
    Fields: () => VW9,
    HttpRequest: () => KW9,
    HttpResponse: () => HW9,
    IHttpRequest: () => ZKA.HttpRequest,
    getHttpHandlerExtensionConfiguration: () => JW9,
    isValidHostname: () => YKA,
    resolveHttpHandlerRuntimeConfig: () => XW9
  });
  IKA.exports = WW9(QKA);
  var JW9 = fy(A => {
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
  var XW9 = fy(A => {
    return {
      httpHandler: A.httpHandler()
    };
  }, "resolveHttpHandlerRuntimeConfig");
  var ZKA = bo1();
  var FW9 = class {
    static {
      fy(this, "Field");
    }
    constructor({
      name: A,
      kind: B = ZKA.FieldPosition.HEADER,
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
  var VW9 = class {
    constructor({
      fields: A = [],
      encoding: B = "utf-8"
    }) {
      this.entries = {};
      A.forEach(this.setField.bind(this));
      this.encoding = B;
    }
    static {
      fy(this, "Fields");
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
  var KW9 = class A {
    static {
      fy(this, "HttpRequest");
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
        Q.query = GKA(Q.query);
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
  function GKA(A) {
    return Object.keys(A).reduce((B, Q) => {
      let Z = A[Q];
      return {
        ...B,
        [Q]: Array.isArray(Z) ? [...Z] : Z
      };
    }, {});
  }
  fy(GKA, "cloneQuery");
  var HW9 = class {
    static {
      fy(this, "HttpResponse");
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
  function YKA(A) {
    return /^[a-z0-9][a-z0-9\.\-]*[a-z0-9]$/.test(A);
  }
  fy(YKA, "isValidHostname");
}