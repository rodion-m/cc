(zP8, hU2) => {
  var {
    defineProperty: UM1,
    getOwnPropertyDescriptor: lm4,
    getOwnPropertyNames: pm4
  } = Object;
  var im4 = Object.prototype.hasOwnProperty;
  var SL = (A, B) => UM1(A, "name", {
    value: B,
    configurable: true
  });
  var nm4 = (A, B) => {
    for (var Q in B) {
      UM1(A, Q, {
        get: B[Q],
        enumerable: true
      });
    }
  };
  var am4 = (A, B, Q, Z) => {
    if (B && typeof B === "object" || typeof B === "function") {
      for (let G of pm4(B)) {
        if (!im4.call(A, G) && G !== Q) {
          UM1(A, G, {
            get: () => B[G],
            enumerable: !(Z = lm4(B, G)) || Z.enumerable
          });
        }
      }
    }
    return A;
  };
  var sm4 = A => am4(UM1({}, "__esModule", {
    value: true
  }), A);
  var xU2 = {};
  nm4(xU2, {
    NODE_REGION_CONFIG_FILE_OPTIONS: () => em4,
    NODE_REGION_CONFIG_OPTIONS: () => tm4,
    REGION_ENV_NAME: () => vU2,
    REGION_INI_NAME: () => bU2,
    getAwsRegionExtensionConfiguration: () => rm4,
    resolveAwsRegionExtensionConfiguration: () => om4,
    resolveRegionConfig: () => Ad4
  });
  hU2.exports = sm4(xU2);
  var rm4 = SL(A => {
    return {
      setRegion(B) {
        A.region = B;
      },
      region() {
        return A.region;
      }
    };
  }, "getAwsRegionExtensionConfiguration");
  var om4 = SL(A => {
    return {
      region: A.region()
    };
  }, "resolveAwsRegionExtensionConfiguration");
  var vU2 = "AWS_REGION";
  var bU2 = "region";
  var tm4 = {
    environmentVariableSelector: SL(A => A[vU2], "environmentVariableSelector"),
    configFileSelector: SL(A => A[bU2], "configFileSelector"),
    default: SL(() => {
      throw new Error("Region is missing");
    }, "default")
  };
  var em4 = {
    preferredFile: "credentials"
  };
  var fU2 = SL(A => typeof A === "string" && (A.startsWith("fips-") || A.endsWith("-fips")), "isFipsRegion");
  var _U2 = SL(A => fU2(A) ? ["fips-aws-global", "aws-fips"].includes(A) ? "us-east-1" : A.replace(/fips-(dkr-|prod-)?|-fips/, "") : A, "getRealRegion");
  var Ad4 = SL(A => {
    let {
      region: B,
      useFipsEndpoint: Q
    } = A;
    if (!B) {
      throw new Error("Region is missing");
    }
    return Object.assign(A, {
      region: SL(async () => {
        if (typeof B === "string") {
          return _U2(B);
        }
        let Z = await B();
        return _U2(Z);
      }, "region"),
      useFipsEndpoint: SL(async () => {
        let Z = typeof B === "string" ? B : await B();
        if (fU2(Z)) {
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