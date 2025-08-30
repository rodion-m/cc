(pp8, em2) => {
  var {
    defineProperty: VS1,
    getOwnPropertyDescriptor: AX6,
    getOwnPropertyNames: BX6
  } = Object;
  var QX6 = Object.prototype.hasOwnProperty;
  var Qx = (A, B) => VS1(A, "name", {
    value: B,
    configurable: true
  });
  var ZX6 = (A, B) => {
    for (var Q in B) {
      VS1(A, Q, {
        get: B[Q],
        enumerable: true
      });
    }
  };
  var GX6 = (A, B, Q, Z) => {
    if (B && typeof B === "object" || typeof B === "function") {
      for (let G of BX6(B)) {
        if (!QX6.call(A, G) && G !== Q) {
          VS1(A, G, {
            get: () => B[G],
            enumerable: !(Z = AX6(B, G)) || Z.enumerable
          });
        }
      }
    }
    return A;
  };
  var YX6 = A => GX6(VS1({}, "__esModule", {
    value: true
  }), A);
  var sm2 = {};
  ZX6(sm2, {
    Field: () => JX6,
    Fields: () => XX6,
    HttpRequest: () => FX6,
    HttpResponse: () => VX6,
    IHttpRequest: () => rm2.HttpRequest,
    getHttpHandlerExtensionConfiguration: () => IX6,
    isValidHostname: () => tm2,
    resolveHttpHandlerRuntimeConfig: () => WX6
  });
  em2.exports = YX6(sm2);
  var IX6 = Qx(A => {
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
  var WX6 = Qx(A => {
    return {
      httpHandler: A.httpHandler()
    };
  }, "resolveHttpHandlerRuntimeConfig");
  var rm2 = hX0();
  var JX6 = class {
    static {
      Qx(this, "Field");
    }
    constructor({
      name: A,
      kind: B = rm2.FieldPosition.HEADER,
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
  var XX6 = class {
    constructor({
      fields: A = [],
      encoding: B = "utf-8"
    }) {
      this.entries = {};
      A.forEach(this.setField.bind(this));
      this.encoding = B;
    }
    static {
      Qx(this, "Fields");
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
  var FX6 = class A {
    static {
      Qx(this, "HttpRequest");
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
        Q.query = om2(Q.query);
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
  function om2(A) {
    return Object.keys(A).reduce((B, Q) => {
      let Z = A[Q];
      return {
        ...B,
        [Q]: Array.isArray(Z) ? [...Z] : Z
      };
    }, {});
  }
  Qx(om2, "cloneQuery");
  var VX6 = class {
    static {
      Qx(this, "HttpResponse");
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
  function tm2(A) {
    return /^[a-z0-9][a-z0-9\.\-]*[a-z0-9]$/.test(A);
  }
  Qx(tm2, "isValidHostname");
}