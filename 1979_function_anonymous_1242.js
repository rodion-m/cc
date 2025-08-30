hX2 => {
  Object.defineProperty(hX2, "__esModule", {
    value: true
  });
  hX2.resolveHttpAuthSchemeConfig = hX2.resolveStsAuthConfig = hX2.defaultSTSHttpAuthSchemeProvider = hX2.defaultSTSHttpAuthSchemeParametersProvider = undefined;
  var Zy4 = kW();
  var J30 = D8();
  var Gy4 = g51();
  var Yy4 = async (A, B, Q) => {
    return {
      operation: J30.getSmithyContext(B).operation,
      region: (await J30.normalizeProvider(A.region)()) || (() => {
        throw new Error("expected `region` to be configured for `aws.auth#sigv4`");
      })()
    };
  };
  hX2.defaultSTSHttpAuthSchemeParametersProvider = Yy4;
  function Iy4(A) {
    return {
      schemeId: "aws.auth#sigv4",
      signingProperties: {
        name: "sts",
        region: A.region
      },
      propertiesExtractor: (B, Q) => ({
        signingProperties: {
          config: B,
          context: Q
        }
      })
    };
  }
  function Wy4(A) {
    return {
      schemeId: "smithy.api#noAuth"
    };
  }
  var Jy4 = A => {
    let B = [];
    switch (A.operation) {
      case "AssumeRoleWithWebIdentity":
        {
          B.push(Wy4(A));
          break;
        }
      default:
        B.push(Iy4(A));
    }
    return B;
  };
  hX2.defaultSTSHttpAuthSchemeProvider = Jy4;
  var Xy4 = A => Object.assign(A, {
    stsClientCtor: Gy4.STSClient
  });
  hX2.resolveStsAuthConfig = Xy4;
  var Fy4 = A => {
    let B = hX2.resolveStsAuthConfig(A);
    let Q = Zy4.resolveAwsSdkSigV4Config(B);
    return Object.assign(Q, {
      authSchemePreference: J30.normalizeProvider(A.authSchemePreference ?? [])
    });
  };
  hX2.resolveHttpAuthSchemeConfig = Fy4;
}