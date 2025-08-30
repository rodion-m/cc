JMA => {
  Object.defineProperty(JMA, "__esModule", {
    value: true
  });
  JMA.resolveHttpAuthSchemeConfig = JMA.defaultBedrockHttpAuthSchemeProvider = JMA.defaultBedrockHttpAuthSchemeParametersProvider = undefined;
  var mR9 = MW();
  var Q10 = zB();
  var Z10 = D8();
  var dR9 = async (A, B, Q) => {
    return {
      operation: Z10.getSmithyContext(B).operation,
      region: (await Z10.normalizeProvider(A.region)()) || (() => {
        throw new Error("expected `region` to be configured for `aws.auth#sigv4`");
      })()
    };
  };
  JMA.defaultBedrockHttpAuthSchemeParametersProvider = dR9;
  function cR9(A) {
    return {
      schemeId: "aws.auth#sigv4",
      signingProperties: {
        name: "bedrock",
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
  function lR9(A) {
    return {
      schemeId: "smithy.api#httpBearerAuth",
      propertiesExtractor: ({
        profile: B,
        filepath: Q,
        configFilepath: Z,
        ignoreCache: G
      }, Y) => ({
        identityProperties: {
          profile: B,
          filepath: Q,
          configFilepath: Z,
          ignoreCache: G
        }
      })
    };
  }
  var pR9 = A => {
    let B = [];
    switch (A.operation) {
      default:
        B.push(cR9(A));
        B.push(lR9(A));
    }
    return B;
  };
  JMA.defaultBedrockHttpAuthSchemeProvider = pR9;
  var iR9 = A => {
    let B = Q10.memoizeIdentityProvider(A.token, Q10.isIdentityExpired, Q10.doesIdentityRequireRefresh);
    let Q = mR9.resolveAwsSdkSigV4Config(A);
    return Object.assign(Q, {
      authSchemePreference: Z10.normalizeProvider(A.authSchemePreference ?? []),
      token: B
    });
  };
  JMA.resolveHttpAuthSchemeConfig = iR9;
}