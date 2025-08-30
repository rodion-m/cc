RRA => {
  Object.defineProperty(RRA, "__esModule", {
    value: true
  });
  RRA.resolveHttpAuthSchemeConfig = RRA.defaultSSOOIDCHttpAuthSchemeProvider = RRA.defaultSSOOIDCHttpAuthSchemeParametersProvider = undefined;
  var Pj9 = MW();
  var O10 = D8();
  var Sj9 = async (A, B, Q) => {
    return {
      operation: O10.getSmithyContext(B).operation,
      region: (await O10.normalizeProvider(A.region)()) || (() => {
        throw new Error("expected `region` to be configured for `aws.auth#sigv4`");
      })()
    };
  };
  RRA.defaultSSOOIDCHttpAuthSchemeParametersProvider = Sj9;
  function jj9(A) {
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
  function yj9(A) {
    return {
      schemeId: "smithy.api#noAuth"
    };
  }
  var kj9 = A => {
    let B = [];
    switch (A.operation) {
      case "CreateToken":
        {
          B.push(yj9(A));
          break;
        }
      default:
        B.push(jj9(A));
    }
    return B;
  };
  RRA.defaultSSOOIDCHttpAuthSchemeProvider = kj9;
  var _j9 = A => {
    let B = Pj9.resolveAwsSdkSigV4Config(A);
    return Object.assign(B, {
      authSchemePreference: O10.normalizeProvider(A.authSchemePreference ?? [])
    });
  };
  RRA.resolveHttpAuthSchemeConfig = _j9;
}