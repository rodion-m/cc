(Zl8, p_2) => {
  var {
    defineProperty: rT1,
    getOwnPropertyDescriptor: i46,
    getOwnPropertyNames: n46
  } = Object;
  var a46 = Object.prototype.hasOwnProperty;
  var r_ = (A, B) => rT1(A, "name", {
    value: B,
    configurable: true
  });
  var s46 = (A, B) => {
    for (var Q in B) {
      rT1(A, Q, {
        get: B[Q],
        enumerable: true
      });
    }
  };
  var r46 = (A, B, Q, Z) => {
    if (B && typeof B === "object" || typeof B === "function") {
      for (let G of n46(B)) {
        if (!a46.call(A, G) && G !== Q) {
          rT1(A, G, {
            get: () => B[G],
            enumerable: !(Z = i46(B, G)) || Z.enumerable
          });
        }
      }
    }
    return A;
  };
  var o46 = A => r46(rT1({}, "__esModule", {
    value: true
  }), A);
  var h_2 = {};
  s46(h_2, {
    Field: () => B66,
    Fields: () => Q66,
    HttpRequest: () => Z66,
    HttpResponse: () => G66,
    getHttpHandlerExtensionConfiguration: () => t46,
    isValidHostname: () => l_2,
    resolveHttpHandlerRuntimeConfig: () => e46
  });
  p_2.exports = o46(h_2);
  var t46 = r_(A => {
    let B = A.httpHandler;
    return {
      setHttpHandler(Q) {
        B = Q;
      },
      httpHandler() {
        return B;
      },
      updateHttpClientConfig(Q, Z) {
        B.updateHttpClientConfig(Q, Z);
      },
      httpHandlerConfigs() {
        return B.httpHandlerConfigs();
      }
    };
  }, "getHttpHandlerExtensionConfiguration");
  var e46 = r_(A => {
    return {
      httpHandler: A.httpHandler()
    };
  }, "resolveHttpHandlerRuntimeConfig");
  var A66 = PJ0();
  var g_2 = class A {
    constructor({
      name: B,
      kind: Q = A66.FieldPosition.HEADER,
      values: Z = []
    }) {
      this.name = B;
      this.kind = Q;
      this.values = Z;
    }
    add(B) {
      this.values.push(B);
    }
    set(B) {
      this.values = B;
    }
    remove(B) {
      this.values = this.values.filter(Q => Q !== B);
    }
    toString() {
      return this.values.map(B => B.includes(",") || B.includes(" ") ? `"${B}"` : B).join(", ");
    }
    get() {
      return this.values;
    }
  };
  r_(g_2, "Field");
  var B66 = g_2;
  var u_2 = class A {
    constructor({
      fields: B = [],
      encoding: Q = "utf-8"
    }) {
      this.entries = {};
      B.forEach(this.setField.bind(this));
      this.encoding = Q;
    }
    setField(B) {
      this.entries[B.name.toLowerCase()] = B;
    }
    getField(B) {
      return this.entries[B.toLowerCase()];
    }
    removeField(B) {
      delete this.entries[B.toLowerCase()];
    }
    getByType(B) {
      return Object.values(this.entries).filter(Q => Q.kind === B);
    }
  };
  r_(u_2, "Fields");
  var Q66 = u_2;
  var m_2 = class A {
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
    static isInstance(B) {
      if (!B) {
        return false;
      }
      let Q = B;
      return "method" in Q && "protocol" in Q && "hostname" in Q && "path" in Q && typeof Q.query === "object" && typeof Q.headers === "object";
    }
    clone() {
      let B = new A({
        ...this,
        headers: {
          ...this.headers
        }
      });
      if (B.query) {
        B.query = d_2(B.query);
      }
      return B;
    }
  };
  r_(m_2, "HttpRequest");
  var Z66 = m_2;
  function d_2(A) {
    return Object.keys(A).reduce((B, Q) => {
      let Z = A[Q];
      return {
        ...B,
        [Q]: Array.isArray(Z) ? [...Z] : Z
      };
    }, {});
  }
  r_(d_2, "cloneQuery");
  var c_2 = class A {
    constructor(B) {
      this.statusCode = B.statusCode;
      this.reason = B.reason;
      this.headers = B.headers || {};
      this.body = B.body;
    }
    static isInstance(B) {
      if (!B) {
        return false;
      }
      let Q = B;
      return typeof Q.statusCode === "number" && typeof Q.headers === "object";
    }
  };
  r_(c_2, "HttpResponse");
  var G66 = c_2;
  function l_2(A) {
    return /^[a-z0-9][a-z0-9\.\-]*[a-z0-9]$/.test(A);
  }
  r_(l_2, "isValidHostname");
}