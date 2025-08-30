B52 => {
  Object.defineProperty(B52, "__esModule", {
    value: true
  });
  B52.resolveHttpAuthSchemeConfig = B52.resolveStsAuthConfig = B52.defaultSTSHttpAuthSchemeProvider = B52.defaultSTSHttpAuthSchemeParametersProvider = undefined;
  var jU4 = SW();
  var X50 = D8();
  var yU4 = U51();
  var kU4 = async (A, B, Q) => {
    return {
      operation: X50.getSmithyContext(B).operation,
      region: (await X50.normalizeProvider(A.region)()) || (() => {
        throw new Error("expected `region` to be configured for `aws.auth#sigv4`");
      })()
    };
  };
  B52.defaultSTSHttpAuthSchemeParametersProvider = kU4;
  function _U4(A) {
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
  function xU4(A) {
    return {
      schemeId: "smithy.api#noAuth"
    };
  }
  var vU4 = A => {
    let B = [];
    switch (A.operation) {
      case "AssumeRoleWithWebIdentity":
        {
          B.push(xU4(A));
          break;
        }
      default:
        B.push(_U4(A));
    }
    return B;
  };
  B52.defaultSTSHttpAuthSchemeProvider = vU4;
  var bU4 = A => Object.assign(A, {
    stsClientCtor: yU4.STSClient
  });
  B52.resolveStsAuthConfig = bU4;
  var fU4 = A => {
    let B = B52.resolveStsAuthConfig(A);
    let Q = jU4.resolveAwsSdkSigV4Config(B);
    return Object.assign(Q, {
      authSchemePreference: X50.normalizeProvider(A.authSchemePreference ?? [])
    });
  };
  B52.resolveHttpAuthSchemeConfig = fU4;
}