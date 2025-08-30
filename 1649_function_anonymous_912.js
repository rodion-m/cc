(sH8, hOA) => {
  var {
    create: JS9,
    defineProperty: l91,
    getOwnPropertyDescriptor: XS9,
    getOwnPropertyNames: FS9,
    getPrototypeOf: VS9
  } = Object;
  var KS9 = Object.prototype.hasOwnProperty;
  var N10 = (A, B) => l91(A, "name", {
    value: B,
    configurable: true
  });
  var HS9 = (A, B) => {
    for (var Q in B) {
      l91(A, Q, {
        get: B[Q],
        enumerable: true
      });
    }
  };
  var bOA = (A, B, Q, Z) => {
    if (B && typeof B === "object" || typeof B === "function") {
      for (let G of FS9(B)) {
        if (!KS9.call(A, G) && G !== Q) {
          l91(A, G, {
            get: () => B[G],
            enumerable: !(Z = XS9(B, G)) || Z.enumerable
          });
        }
      }
    }
    return A;
  };
  var zS9 = (A, B, Q) => {
    Q = A != null ? JS9(VS9(A)) : {};
    return bOA(B || !A || !A.__esModule ? l91(Q, "default", {
      value: A,
      enumerable: true
    }) : Q, A);
  };
  var DS9 = A => bOA(l91({}, "__esModule", {
    value: true
  }), A);
  var fOA = {};
  HS9(fOA, {
    resolveDefaultsModeConfig: () => OS9
  });
  hOA.exports = DS9(fOA);
  var CS9 = $4();
  var _OA = IZ();
  var US9 = nB();
  var ES9 = "AWS_EXECUTION_ENV";
  var xOA = "AWS_REGION";
  var vOA = "AWS_DEFAULT_REGION";
  var $S9 = "AWS_EC2_METADATA_DISABLED";
  var wS9 = ["in-region", "cross-region", "mobile", "standard", "legacy"];
  var qS9 = "/latest/meta-data/placement/region";
  var NS9 = "AWS_DEFAULTS_MODE";
  var LS9 = "defaults_mode";
  var MS9 = {
    environmentVariableSelector: A => {
      return A[NS9];
    },
    configFileSelector: A => {
      return A[LS9];
    },
    default: "legacy"
  };
  var OS9 = N10(({
    region: A = _OA.loadConfig(CS9.NODE_REGION_CONFIG_OPTIONS),
    defaultsMode: B = _OA.loadConfig(MS9)
  } = {}) => US9.memoize(async () => {
    let Q = typeof B === "function" ? await B() : B;
    switch (Q?.toLowerCase()) {
      case "auto":
        return RS9(A);
      case "in-region":
      case "cross-region":
      case "mobile":
      case "standard":
      case "legacy":
        return Promise.resolve(Q?.toLocaleLowerCase());
      case undefined:
        return Promise.resolve("legacy");
      default:
        throw new Error(`Invalid parameter for "defaultsMode", expect ${wS9.join(", ")}, got ${Q}`);
    }
  }), "resolveDefaultsModeConfig");
  var RS9 = N10(async A => {
    if (A) {
      let B = typeof A === "function" ? await A() : A;
      let Q = await TS9();
      if (!Q) {
        return "standard";
      }
      if (B === Q) {
        return "in-region";
      } else {
        return "cross-region";
      }
    }
    return "standard";
  }, "resolveNodeDefaultsModeAuto");
  var TS9 = N10(async () => {
    if (process.env[ES9] && (process.env[xOA] || process.env[vOA])) {
      return process.env[xOA] ?? process.env[vOA];
    }
    if (!process.env[$S9]) {
      try {
        let {
          getInstanceMetadataEndpoint: A,
          httpRequest: B
        } = await Promise.resolve().then(() => zS9(bI()));
        let Q = await A();
        return (await B({
          ...Q,
          path: qS9
        })).toString();
      } catch (A) {}
    }
  }, "inferPhysicalRegion");
}