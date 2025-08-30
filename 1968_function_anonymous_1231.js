(hO8, gW2) => {
  var {
    defineProperty: FL1,
    getOwnPropertyDescriptor: RP4,
    getOwnPropertyNames: TP4
  } = Object;
  var PP4 = Object.prototype.hasOwnProperty;
  var NL = (A, B) => FL1(A, "name", {
    value: B,
    configurable: true
  });
  var SP4 = (A, B) => {
    for (var Q in B) {
      FL1(A, Q, {
        get: B[Q],
        enumerable: true
      });
    }
  };
  var jP4 = (A, B, Q, Z) => {
    if (B && typeof B === "object" || typeof B === "function") {
      for (let G of TP4(B)) {
        if (!PP4.call(A, G) && G !== Q) {
          FL1(A, G, {
            get: () => B[G],
            enumerable: !(Z = RP4(B, G)) || Z.enumerable
          });
        }
      }
    }
    return A;
  };
  var yP4 = A => jP4(FL1({}, "__esModule", {
    value: true
  }), A);
  var vW2 = {};
  SP4(vW2, {
    NODE_REGION_CONFIG_FILE_OPTIONS: () => vP4,
    NODE_REGION_CONFIG_OPTIONS: () => xP4,
    REGION_ENV_NAME: () => bW2,
    REGION_INI_NAME: () => fW2,
    getAwsRegionExtensionConfiguration: () => kP4,
    resolveAwsRegionExtensionConfiguration: () => _P4,
    resolveRegionConfig: () => bP4
  });
  gW2.exports = yP4(vW2);
  var kP4 = NL(A => {
    return {
      setRegion(B) {
        A.region = B;
      },
      region() {
        return A.region;
      }
    };
  }, "getAwsRegionExtensionConfiguration");
  var _P4 = NL(A => {
    return {
      region: A.region()
    };
  }, "resolveAwsRegionExtensionConfiguration");
  var bW2 = "AWS_REGION";
  var fW2 = "region";
  var xP4 = {
    environmentVariableSelector: NL(A => A[bW2], "environmentVariableSelector"),
    configFileSelector: NL(A => A[fW2], "configFileSelector"),
    default: NL(() => {
      throw new Error("Region is missing");
    }, "default")
  };
  var vP4 = {
    preferredFile: "credentials"
  };
  var hW2 = NL(A => typeof A === "string" && (A.startsWith("fips-") || A.endsWith("-fips")), "isFipsRegion");
  var xW2 = NL(A => hW2(A) ? ["fips-aws-global", "aws-fips"].includes(A) ? "us-east-1" : A.replace(/fips-(dkr-|prod-)?|-fips/, "") : A, "getRealRegion");
  var bP4 = NL(A => {
    let {
      region: B,
      useFipsEndpoint: Q
    } = A;
    if (!B) {
      throw new Error("Region is missing");
    }
    return Object.assign(A, {
      region: NL(async () => {
        if (typeof B === "string") {
          return xW2(B);
        }
        let Z = await B();
        return xW2(Z);
      }, "region"),
      useFipsEndpoint: NL(async () => {
        let Z = typeof B === "string" ? B : await B();
        if (hW2(Z)) {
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