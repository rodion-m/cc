y42 => {
  Object.defineProperty(y42, "__esModule", {
    value: true
  });
  y42.resolveHttpAuthSchemeConfig = y42.defaultSSOOIDCHttpAuthSchemeProvider = y42.defaultSSOOIDCHttpAuthSchemeParametersProvider = undefined;
  var cD4 = SW();
  var o60 = D8();
  var lD4 = async (A, B, Q) => {
    return {
      operation: o60.getSmithyContext(B).operation,
      region: (await o60.normalizeProvider(A.region)()) || (() => {
        throw new Error("expected `region` to be configured for `aws.auth#sigv4`");
      })()
    };
  };
  y42.defaultSSOOIDCHttpAuthSchemeParametersProvider = lD4;
  function pD4(A) {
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
  function iD4(A) {
    return {
      schemeId: "smithy.api#noAuth"
    };
  }
  var nD4 = A => {
    let B = [];
    switch (A.operation) {
      case "CreateToken":
        {
          B.push(iD4(A));
          break;
        }
      default:
        B.push(pD4(A));
    }
    return B;
  };
  y42.defaultSSOOIDCHttpAuthSchemeProvider = nD4;
  var aD4 = A => {
    let B = cD4.resolveAwsSdkSigV4Config(A);
    return Object.assign(B, {
      authSchemePreference: o60.normalizeProvider(A.authSchemePreference ?? [])
    });
  };
  y42.resolveHttpAuthSchemeConfig = aD4;
}