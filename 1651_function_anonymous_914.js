(oH8, oOA) => {
  var {
    defineProperty: CU1,
    getOwnPropertyDescriptor: hS9,
    getOwnPropertyNames: gS9
  } = Object;
  var uS9 = Object.prototype.hasOwnProperty;
  var xN = (A, B) => CU1(A, "name", {
    value: B,
    configurable: true
  });
  var mS9 = (A, B) => {
    for (var Q in B) {
      CU1(A, Q, {
        get: B[Q],
        enumerable: true
      });
    }
  };
  var dS9 = (A, B, Q, Z) => {
    if (B && typeof B === "object" || typeof B === "function") {
      for (let G of gS9(B)) {
        if (!uS9.call(A, G) && G !== Q) {
          CU1(A, G, {
            get: () => B[G],
            enumerable: !(Z = hS9(B, G)) || Z.enumerable
          });
        }
      }
    }
    return A;
  };
  var cS9 = A => dS9(CU1({}, "__esModule", {
    value: true
  }), A);
  var nOA = {};
  mS9(nOA, {
    NODE_REGION_CONFIG_FILE_OPTIONS: () => nS9,
    NODE_REGION_CONFIG_OPTIONS: () => iS9,
    REGION_ENV_NAME: () => aOA,
    REGION_INI_NAME: () => sOA,
    getAwsRegionExtensionConfiguration: () => lS9,
    resolveAwsRegionExtensionConfiguration: () => pS9,
    resolveRegionConfig: () => aS9
  });
  oOA.exports = cS9(nOA);
  var lS9 = xN(A => {
    return {
      setRegion(B) {
        A.region = B;
      },
      region() {
        return A.region;
      }
    };
  }, "getAwsRegionExtensionConfiguration");
  var pS9 = xN(A => {
    return {
      region: A.region()
    };
  }, "resolveAwsRegionExtensionConfiguration");
  var aOA = "AWS_REGION";
  var sOA = "region";
  var iS9 = {
    environmentVariableSelector: xN(A => A[aOA], "environmentVariableSelector"),
    configFileSelector: xN(A => A[sOA], "configFileSelector"),
    default: xN(() => {
      throw new Error("Region is missing");
    }, "default")
  };
  var nS9 = {
    preferredFile: "credentials"
  };
  var rOA = xN(A => typeof A === "string" && (A.startsWith("fips-") || A.endsWith("-fips")), "isFipsRegion");
  var iOA = xN(A => rOA(A) ? ["fips-aws-global", "aws-fips"].includes(A) ? "us-east-1" : A.replace(/fips-(dkr-|prod-)?|-fips/, "") : A, "getRealRegion");
  var aS9 = xN(A => {
    let {
      region: B,
      useFipsEndpoint: Q
    } = A;
    if (!B) {
      throw new Error("Region is missing");
    }
    return Object.assign(A, {
      region: xN(async () => {
        if (typeof B === "string") {
          return iOA(B);
        }
        let Z = await B();
        return iOA(Z);
      }, "region"),
      useFipsEndpoint: xN(async () => {
        let Z = typeof B === "string" ? B : await B();
        if (rOA(Z)) {
          return true;
        }
        if (typeof Q !== "function") {
          return Promise.resolve(!!Q);
        } else {
          return Q();
        }
      }, "useFipsEndpoint")
    });
  }, "resolveRegionConfig");
}