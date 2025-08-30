TlA => {
  Object.defineProperty(TlA, "__esModule", {
    value: true
  });
  TlA.resolveHttpAuthSchemeConfig = TlA.resolveStsAuthConfig = TlA.defaultSTSHttpAuthSchemeProvider = TlA.defaultSTSHttpAuthSchemeParametersProvider = undefined;
  var KA4 = OW();
  var $B0 = D8();
  var HA4 = f41();
  var zA4 = async (A, B, Q) => {
    return {
      operation: $B0.getSmithyContext(B).operation,
      region: (await $B0.normalizeProvider(A.region)()) || (() => {
        throw new Error("expected `region` to be configured for `aws.auth#sigv4`");
      })()
    };
  };
  TlA.defaultSTSHttpAuthSchemeParametersProvider = zA4;
  function DA4(A) {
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
  function CA4(A) {
    return {
      schemeId: "smithy.api#noAuth"
    };
  }
  var UA4 = A => {
    let B = [];
    switch (A.operation) {
      case "AssumeRoleWithWebIdentity":
        {
          B.push(CA4(A));
          break;
        }
      default:
        B.push(DA4(A));
    }
    return B;
  };
  TlA.defaultSTSHttpAuthSchemeProvider = UA4;
  var EA4 = A => Object.assign(A, {
    stsClientCtor: HA4.STSClient
  });
  TlA.resolveStsAuthConfig = EA4;
  var $A4 = A => {
    let B = TlA.resolveStsAuthConfig(A);
    let Q = KA4.resolveAwsSdkSigV4Config(B);
    return Object.assign(Q, {
      authSchemePreference: $B0.normalizeProvider(A.authSchemePreference ?? [])
    });
  };
  TlA.resolveHttpAuthSchemeConfig = $A4;
}