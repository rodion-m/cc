l$2 => {
  Object.defineProperty(l$2, "__esModule", {
    value: true
  });
  l$2.resolveHttpAuthSchemeConfig = l$2.defaultSSOOIDCHttpAuthSchemeProvider = l$2.defaultSSOOIDCHttpAuthSchemeParametersProvider = undefined;
  var vl4 = iK();
  var tG0 = D8();
  var bl4 = async (A, B, Q) => {
    return {
      operation: tG0.getSmithyContext(B).operation,
      region: (await tG0.normalizeProvider(A.region)()) || (() => {
        throw new Error("expected `region` to be configured for `aws.auth#sigv4`");
      })()
    };
  };
  l$2.defaultSSOOIDCHttpAuthSchemeParametersProvider = bl4;
  function fl4(A) {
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
  function hl4(A) {
    return {
      schemeId: "smithy.api#noAuth"
    };
  }
  var gl4 = A => {
    let B = [];
    switch (A.operation) {
      case "CreateToken":
        {
          B.push(hl4(A));
          break;
        }
      default:
        B.push(fl4(A));
    }
    return B;
  };
  l$2.defaultSSOOIDCHttpAuthSchemeProvider = gl4;
  var ul4 = A => {
    let B = vl4.resolveAwsSdkSigV4Config(A);
    return Object.assign(B, {
      authSchemePreference: tG0.normalizeProvider(A.authSchemePreference ?? [])
    });
  };
  l$2.resolveHttpAuthSchemeConfig = ul4;
}