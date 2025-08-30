H7 => {
  var YU6 = H7 && H7.__createBinding || (Object.create ? function (A, B, Q, Z = Q) {
    var G = Object.getOwnPropertyDescriptor(B, Q);
    if (!G || ("get" in G ? !B.__esModule : G.writable || G.configurable)) {
      G = {
        enumerable: true,
        get: function () {
          return B[Q];
        }
      };
    }
    Object.defineProperty(A, Z, G);
  } : function (A, B, Q, Z = Q) {
    A[Z] = B[Q];
  });
  var IU6 = H7 && H7.__setModuleDefault || (Object.create ? function (A, B) {
    Object.defineProperty(A, "default", {
      enumerable: true,
      value: B
    });
  } : function (A, B) {
    A.default = B;
  });
  var Pi2 = H7 && H7.__importStar || function (A) {
    if (A && A.__esModule) {
      return A;
    }
    var B = {};
    if (A != null) {
      for (var Q in A) {
        if (Q !== "default" && Object.prototype.hasOwnProperty.call(A, Q)) {
          YU6(B, A, Q);
        }
      }
    }
    IU6(B, A);
    return B;
  };
  Object.defineProperty(H7, "__esModule", {
    value: true
  });
  H7.env = H7.DebugLogBackendBase = H7.placeholder = H7.AdhocDebugLogger = H7.LogSeverity = undefined;
  H7.getNodeBackend = VV0;
  H7.getDebugBackend = JU6;
  H7.getStructuredBackend = XU6;
  H7.setBackend = FU6;
  H7.log = ki2;
  var WU6 = X1("node:events");
  var L31 = Pi2(X1("node:process"));
  var Si2 = Pi2(X1("node:util"));
  var rz = Ti2();
  var Dw;
  (function (A) {
    A.DEFAULT = "DEFAULT";
    A.DEBUG = "DEBUG";
    A.INFO = "INFO";
    A.WARNING = "WARNING";
    A.ERROR = "ERROR";
  })(Dw || (H7.LogSeverity = Dw = {}));
  class Ij1 extends WU6.EventEmitter {
    constructor(A, B) {
      super();
      this.namespace = A;
      this.upstream = B;
      this.func = Object.assign(this.invoke.bind(this), {
        instance: this,
        on: (Q, Z) => this.on(Q, Z)
      });
      this.func.debug = (...Q) => this.invokeSeverity(Dw.DEBUG, ...Q);
      this.func.info = (...Q) => this.invokeSeverity(Dw.INFO, ...Q);
      this.func.warn = (...Q) => this.invokeSeverity(Dw.WARNING, ...Q);
      this.func.error = (...Q) => this.invokeSeverity(Dw.ERROR, ...Q);
      this.func.sublog = Q => ki2(Q, this.func);
    }
    invoke(A, ...B) {
      if (this.upstream) {
        this.upstream(A, ...B);
      }
      this.emit("log", A, B);
    }
    invokeSeverity(A, ...B) {
      this.invoke({
        severity: A
      }, ...B);
    }
  }
  H7.AdhocDebugLogger = Ij1;
  H7.placeholder = new Ij1("", () => {}).func;
  class M31 {
    constructor() {
      this.cached = new Map();
      this.filters = [];
      this.filtersSet = false;
      let B = L31.env[H7.env.nodeEnables] ?? "*";
      if (B === "all") {
        B = "*";
      }
      this.filters = B.split(",");
    }
    log(A, B, ...Q) {
      try {
        if (!this.filtersSet) {
          this.setFilters();
          this.filtersSet = true;
        }
        let Z = this.cached.get(A);
        if (!Z) {
          Z = this.makeLogger(A);
          this.cached.set(A, Z);
        }
        Z(B, ...Q);
      } catch (Z) {
        console.error(Z);
      }
    }
  }
  H7.DebugLogBackendBase = M31;
  class HV0 extends M31 {
    constructor() {
      super(...arguments);
      this.enabledRegexp = /.*/g;
    }
    isEnabled(A) {
      return this.enabledRegexp.test(A);
    }
    makeLogger(A) {
      if (!this.enabledRegexp.test(A)) {
        return () => {};
      }
      return (B, ...Q) => {
        let G = `${rz.Colours.green}${A}${rz.Colours.reset}`;
        let Y = `${rz.Colours.yellow}${L31.pid}${rz.Colours.reset}`;
        let I;
        switch (B.severity) {
          case Dw.ERROR:
            I = `${rz.Colours.red}${B.severity}${rz.Colours.reset}`;
            break;
          case Dw.INFO:
            I = `${rz.Colours.magenta}${B.severity}${rz.Colours.reset}`;
            break;
          case Dw.WARNING:
            I = `${rz.Colours.yellow}${B.severity}${rz.Colours.reset}`;
            break;
          default:
            I = B.severity ?? Dw.DEFAULT;
            break;
        }
        let W = Si2.formatWithOptions({
          colors: rz.Colours.enabled
        }, ...Q);
        let J = Object.assign({}, B);
        delete J.severity;
        let X = Object.getOwnPropertyNames(J).length ? JSON.stringify(J) : "";
        let F = X ? `${rz.Colours.grey}${X}${rz.Colours.reset}` : "";
        console.error("%s [%s|%s] %s%s", Y, G, I, W, X ? ` ${F}` : "");
      };
    }
    setFilters() {
      let B = this.filters.join(",").replace(/[|\\{}()[\]^$+?.]/g, "\\$&").replace(/\*/g, ".*").replace(/,/g, "$|^");
      this.enabledRegexp = new RegExp(`^${B}$`, "i");
    }
  }
  function VV0() {
    return new HV0();
  }
  class ji2 extends M31 {
    constructor(A) {
      super();
      this.debugPkg = A;
    }
    makeLogger(A) {
      let B = this.debugPkg(A);
      return (Q, ...Z) => {
        B(Z[0], ...Z.slice(1));
      };
    }
    setFilters() {
      let B = L31.env.NODE_DEBUG ?? "";
      L31.env.NODE_DEBUG = `${B}${B ? "," : ""}${this.filters.join(",")}`;
    }
  }
  function JU6(A) {
    return new ji2(A);
  }
  class yi2 extends M31 {
    constructor(A) {
      super();
      this.upstream = A ?? new HV0();
    }
    makeLogger(A) {
      let B = this.upstream.makeLogger(A);
      return (Q, ...Z) => {
        let Y = Q.severity ?? Dw.INFO;
        let I = Object.assign({
          severity: Y,
          message: Si2.format(...Z)
        }, Q);
        let W = JSON.stringify(I);
        B(Q, W);
      };
    }
    setFilters() {
      this.upstream.setFilters();
    }
  }
  function XU6(A) {
    return new yi2(A);
  }
  H7.env = {
    nodeEnables: "GOOGLE_SDK_NODE_LOGGING"
  };
  var KV0 = new Map();
  var kU = undefined;
  function FU6(A) {
    kU = A;
    KV0.clear();
  }
  function ki2(A, B) {
    if (!L31.env[H7.env.nodeEnables]) {
      return H7.placeholder;
    }
    if (!A) {
      return H7.placeholder;
    }
    if (B) {
      A = `${B.instance.namespace}:${A}`;
    }
    let Z = KV0.get(A);
    if (Z) {
      return Z.func;
    }
    if (kU === null) {
      return H7.placeholder;
    } else if (kU === undefined) {
      kU = VV0();
    }
    let G = (() => {
      let Y = undefined;
      return new Ij1(A, (W, ...J) => {
        if (Y !== kU) {
          if (kU === null) {
            return;
          } else if (kU === undefined) {
            kU = VV0();
          }
          Y = kU;
        }
        if (kU !== null && kU !== undefined) {
          kU.log(A, W, ...J);
        }
      });
    })();
    KV0.set(A, G);
    return G.func;
  }
}