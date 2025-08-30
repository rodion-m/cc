sTA => {
  Object.defineProperty(sTA, "__esModule", {
    value: true
  });
  sTA.resolveHttpAuthSchemeConfig = sTA.resolveStsAuthConfig = sTA.defaultSTSHttpAuthSchemeProvider = sTA.defaultSTSHttpAuthSchemeParametersProvider = undefined;
  var Dk9 = MW();
  var h10 = D8();
  var Ck9 = t91();
  var Uk9 = async (A, B, Q) => {
    return {
      operation: h10.getSmithyContext(B).operation,
      region: (await h10.normalizeProvider(A.region)()) || (() => {
        throw new Error("expected `region` to be configured for `aws.auth#sigv4`");
      })()
    };
  };
  sTA.defaultSTSHttpAuthSchemeParametersProvider = Uk9;
  function Ek9(A) {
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
  function $k9(A) {
    return {
      schemeId: "smithy.api#noAuth"
    };
  }
  var wk9 = A => {
    let B = [];
    switch (A.operation) {
      case "AssumeRoleWithWebIdentity":
        {
          B.push($k9(A));
          break;
        }
      default:
        B.push(Ek9(A));
    }
    return B;
  };
  sTA.defaultSTSHttpAuthSchemeProvider = wk9;
  var qk9 = A => Object.assign(A, {
    stsClientCtor: Ck9.STSClient
  });
  sTA.resolveStsAuthConfig = qk9;
  var Nk9 = A => {
    let B = sTA.resolveStsAuthConfig(A);
    let Q = Dk9.resolveAwsSdkSigV4Config(B);
    return Object.assign(Q, {
      authSchemePreference: h10.normalizeProvider(A.authSchemePreference ?? [])
    });
  };
  sTA.resolveHttpAuthSchemeConfig = Nk9;
}