(PU8, XmA) => {
  var {
    defineProperty: A$1,
    getOwnPropertyDescriptor: vo9,
    getOwnPropertyNames: bo9
  } = Object;
  var fo9 = Object.prototype.hasOwnProperty;
  var pN = (A, B) => A$1(A, "name", {
    value: B,
    configurable: true
  });
  var ho9 = (A, B) => {
    for (var Q in B) {
      A$1(A, Q, {
        get: B[Q],
        enumerable: true
      });
    }
  };
  var go9 = (A, B, Q, Z) => {
    if (B && typeof B === "object" || typeof B === "function") {
      for (let G of bo9(B)) {
        if (!fo9.call(A, G) && G !== Q) {
          A$1(A, G, {
            get: () => B[G],
            enumerable: !(Z = vo9(B, G)) || Z.enumerable
          });
        }
      }
    }
    return A;
  };
  var uo9 = A => go9(A$1({}, "__esModule", {
    value: true
  }), A);
  var YmA = {};
  ho9(YmA, {
    NODE_REGION_CONFIG_FILE_OPTIONS: () => lo9,
    NODE_REGION_CONFIG_OPTIONS: () => co9,
    REGION_ENV_NAME: () => ImA,
    REGION_INI_NAME: () => WmA,
    getAwsRegionExtensionConfiguration: () => mo9,
    resolveAwsRegionExtensionConfiguration: () => do9,
    resolveRegionConfig: () => po9
  });
  XmA.exports = uo9(YmA);
  var mo9 = pN(A => {
    return {
      setRegion(B) {
        A.region = B;
      },
      region() {
        return A.region;
      }
    };
  }, "getAwsRegionExtensionConfiguration");
  var do9 = pN(A => {
    return {
      region: A.region()
    };
  }, "resolveAwsRegionExtensionConfiguration");
  var ImA = "AWS_REGION";
  var WmA = "region";
  var co9 = {
    environmentVariableSelector: pN(A => A[ImA], "environmentVariableSelector"),
    configFileSelector: pN(A => A[WmA], "configFileSelector"),
    default: pN(() => {
      throw new Error("Region is missing");
    }, "default")
  };
  var lo9 = {
    preferredFile: "credentials"
  };
  var JmA = pN(A => typeof A === "string" && (A.startsWith("fips-") || A.endsWith("-fips")), "isFipsRegion");
  var GmA = pN(A => JmA(A) ? ["fips-aws-global", "aws-fips"].includes(A) ? "us-east-1" : A.replace(/fips-(dkr-|prod-)?|-fips/, "") : A, "getRealRegion");
  var po9 = pN(A => {
    let {
      region: B,
      useFipsEndpoint: Q
    } = A;
    if (!B) {
      throw new Error("Region is missing");
    }
    return Object.assign(A, {
      region: pN(async () => {
        if (typeof B === "string") {
          return GmA(B);
        }
        let Z = await B();
        return GmA(Z);
      }, "region"),
      useFipsEndpoint: pN(async () => {
        let Z = typeof B === "string" ? B : await B();
        if (JmA(Z)) {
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