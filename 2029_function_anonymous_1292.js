fC2 => {
  Object.defineProperty(fC2, "__esModule", {
    value: true
  });
  fC2.resolveHttpAuthSchemeConfig = fC2.resolveStsAuthConfig = fC2.defaultSTSHttpAuthSchemeProvider = fC2.defaultSTSHttpAuthSchemeParametersProvider = undefined;
  var ou4 = iK();
  var QG0 = D8();
  var tu4 = A81();
  var eu4 = async (A, B, Q) => {
    return {
      operation: QG0.getSmithyContext(B).operation,
      region: (await QG0.normalizeProvider(A.region)()) || (() => {
        throw new Error("expected `region` to be configured for `aws.auth#sigv4`");
      })()
    };
  };
  fC2.defaultSTSHttpAuthSchemeParametersProvider = eu4;
  function Am4(A) {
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
  function Bm4(A) {
    return {
      schemeId: "smithy.api#noAuth"
    };
  }
  var Qm4 = A => {
    let B = [];
    switch (A.operation) {
      case "AssumeRoleWithWebIdentity":
        {
          B.push(Bm4(A));
          break;
        }
      default:
        B.push(Am4(A));
    }
    return B;
  };
  fC2.defaultSTSHttpAuthSchemeProvider = Qm4;
  var Zm4 = A => Object.assign(A, {
    stsClientCtor: tu4.STSClient
  });
  fC2.resolveStsAuthConfig = Zm4;
  var Gm4 = A => {
    let B = fC2.resolveStsAuthConfig(A);
    let Q = ou4.resolveAwsSdkSigV4Config(B);
    return Object.assign(Q, {
      authSchemePreference: QG0.normalizeProvider(A.authSchemePreference ?? [])
    });
  };
  fC2.resolveHttpAuthSchemeConfig = Gm4;
}