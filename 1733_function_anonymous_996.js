UdA => {
  Object.defineProperty(UdA, "__esModule", {
    value: true
  });
  UdA.resolveHttpAuthSchemeConfig = UdA.defaultSSOOIDCHttpAuthSchemeProvider = UdA.defaultSSOOIDCHttpAuthSchemeParametersProvider = undefined;
  var Y14 = OW();
  var QB0 = D8();
  var I14 = async (A, B, Q) => {
    return {
      operation: QB0.getSmithyContext(B).operation,
      region: (await QB0.normalizeProvider(A.region)()) || (() => {
        throw new Error("expected `region` to be configured for `aws.auth#sigv4`");
      })()
    };
  };
  UdA.defaultSSOOIDCHttpAuthSchemeParametersProvider = I14;
  function W14(A) {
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
  function J14(A) {
    return {
      schemeId: "smithy.api#noAuth"
    };
  }
  var X14 = A => {
    let B = [];
    switch (A.operation) {
      case "CreateToken":
        {
          B.push(J14(A));
          break;
        }
      default:
        B.push(W14(A));
    }
    return B;
  };
  UdA.defaultSSOOIDCHttpAuthSchemeProvider = X14;
  var F14 = A => {
    let B = Y14.resolveAwsSdkSigV4Config(A);
    return Object.assign(B, {
      authSchemePreference: QB0.normalizeProvider(A.authSchemePreference ?? [])
    });
  };
  UdA.resolveHttpAuthSchemeConfig = F14;
}