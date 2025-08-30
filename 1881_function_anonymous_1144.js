bQ2 => {
  Object.defineProperty(bQ2, "__esModule", {
    value: true
  });
  bQ2.resolveHttpAuthSchemeConfig = bQ2.resolveStsAuthConfig = bQ2.defaultSTSHttpAuthSchemeProvider = bQ2.defaultSTSHttpAuthSchemeParametersProvider = undefined;
  var UH4 = SW();
  var f60 = D8();
  var EH4 = W51();
  var $H4 = async (A, B, Q) => {
    return {
      operation: f60.getSmithyContext(B).operation,
      region: (await f60.normalizeProvider(A.region)()) || (() => {
        throw new Error("expected `region` to be configured for `aws.auth#sigv4`");
      })()
    };
  };
  bQ2.defaultSTSHttpAuthSchemeParametersProvider = $H4;
  function wH4(A) {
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
  function vQ2(A) {
    return {
      schemeId: "smithy.api#noAuth"
    };
  }
  var qH4 = A => {
    let B = [];
    switch (A.operation) {
      case "AssumeRoleWithSAML":
        {
          B.push(vQ2(A));
          break;
        }
      case "AssumeRoleWithWebIdentity":
        {
          B.push(vQ2(A));
          break;
        }
      default:
        B.push(wH4(A));
    }
    return B;
  };
  bQ2.defaultSTSHttpAuthSchemeProvider = qH4;
  var NH4 = A => Object.assign(A, {
    stsClientCtor: EH4.STSClient
  });
  bQ2.resolveStsAuthConfig = NH4;
  var LH4 = A => {
    let B = bQ2.resolveStsAuthConfig(A);
    let Q = UH4.resolveAwsSdkSigV4Config(B);
    return Object.assign(Q, {
      authSchemePreference: f60.normalizeProvider(A.authSchemePreference ?? [])
    });
  };
  bQ2.resolveHttpAuthSchemeConfig = LH4;
}