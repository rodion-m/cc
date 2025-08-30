zJ2 => {
  Object.defineProperty(zJ2, "__esModule", {
    value: true
  });
  zJ2.resolveHttpAuthSchemeConfig = zJ2.defaultSSOOIDCHttpAuthSchemeProvider = zJ2.defaultSSOOIDCHttpAuthSchemeParametersProvider = undefined;
  var CS4 = kW();
  var r70 = D8();
  var US4 = async (A, B, Q) => {
    return {
      operation: r70.getSmithyContext(B).operation,
      region: (await r70.normalizeProvider(A.region)()) || (() => {
        throw new Error("expected `region` to be configured for `aws.auth#sigv4`");
      })()
    };
  };
  zJ2.defaultSSOOIDCHttpAuthSchemeParametersProvider = US4;
  function ES4(A) {
    return {
      schemeId: "aws.auth#sigv4",
      signingProperties: {
        name: "sso-oauth",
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
  function $S4(A) {
    return {
      schemeId: "smithy.api#noAuth"
    };
  }
  var wS4 = A => {
    let B = [];
    switch (A.operation) {
      case "CreateToken":
        {
          B.push($S4(A));
          break;
        }
      default:
        B.push(ES4(A));
    }
    return B;
  };
  zJ2.defaultSSOOIDCHttpAuthSchemeProvider = wS4;
  var qS4 = A => {
    let B = CS4.resolveAwsSdkSigV4Config(A);
    return Object.assign(B, {
      authSchemePreference: r70.normalizeProvider(A.authSchemePreference ?? [])
    });
  };
  zJ2.resolveHttpAuthSchemeConfig = qS4;
}