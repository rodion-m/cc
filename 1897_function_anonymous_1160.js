(NL8, Q42) => {
  var {
    defineProperty: GN1,
    getOwnPropertyDescriptor: ez4,
    getOwnPropertyNames: AD4
  } = Object;
  var BD4 = Object.prototype.hasOwnProperty;
  var zL = (A, B) => GN1(A, "name", {
    value: B,
    configurable: true
  });
  var QD4 = (A, B) => {
    for (var Q in B) {
      GN1(A, Q, {
        get: B[Q],
        enumerable: true
      });
    }
  };
  var ZD4 = (A, B, Q, Z) => {
    if (B && typeof B === "object" || typeof B === "function") {
      for (let G of AD4(B)) {
        if (!BD4.call(A, G) && G !== Q) {
          GN1(A, G, {
            get: () => B[G],
            enumerable: !(Z = ez4(B, G)) || Z.enumerable
          });
        }
      }
    }
    return A;
  };
  var GD4 = A => ZD4(GN1({}, "__esModule", {
    value: true
  }), A);
  var t92 = {};
  QD4(t92, {
    NODE_REGION_CONFIG_FILE_OPTIONS: () => JD4,
    NODE_REGION_CONFIG_OPTIONS: () => WD4,
    REGION_ENV_NAME: () => e92,
    REGION_INI_NAME: () => A42,
    getAwsRegionExtensionConfiguration: () => YD4,
    resolveAwsRegionExtensionConfiguration: () => ID4,
    resolveRegionConfig: () => XD4
  });
  Q42.exports = GD4(t92);
  var YD4 = zL(A => {
    return {
      setRegion(B) {
        A.region = B;
      },
      region() {
        return A.region;
      }
    };
  }, "getAwsRegionExtensionConfiguration");
  var ID4 = zL(A => {
    return {
      region: A.region()
    };
  }, "resolveAwsRegionExtensionConfiguration");
  var e92 = "AWS_REGION";
  var A42 = "region";
  var WD4 = {
    environmentVariableSelector: zL(A => A[e92], "environmentVariableSelector"),
    configFileSelector: zL(A => A[A42], "configFileSelector"),
    default: zL(() => {
      throw new Error("Region is missing");
    }, "default")
  };
  var JD4 = {
    preferredFile: "credentials"
  };
  var B42 = zL(A => typeof A === "string" && (A.startsWith("fips-") || A.endsWith("-fips")), "isFipsRegion");
  var o92 = zL(A => B42(A) ? ["fips-aws-global", "aws-fips"].includes(A) ? "us-east-1" : A.replace(/fips-(dkr-|prod-)?|-fips/, "") : A, "getRealRegion");
  var XD4 = zL(A => {
    let {
      region: B,
      useFipsEndpoint: Q
    } = A;
    if (!B) {
      throw new Error("Region is missing");
    }
    return Object.assign(A, {
      region: zL(async () => {
        if (typeof B === "string") {
          return o92(B);
        }
        let Z = await B();
        return o92(Z);
      }, "region"),
      useFipsEndpoint: zL(async () => {
        let Z = typeof B === "string" ? B : await B();
        if (B42(Z)) {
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