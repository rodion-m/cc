NI2 => {
  Object.defineProperty(NI2, "__esModule", {
    value: true
  });
  NI2.resolveHttpAuthSchemeConfig = NI2.defaultCognitoIdentityHttpAuthSchemeProvider = NI2.defaultCognitoIdentityHttpAuthSchemeParametersProvider = undefined;
  var aR4 = kW();
  var b70 = D8();
  var sR4 = async (A, B, Q) => {
    return {
      operation: b70.getSmithyContext(B).operation,
      region: (await b70.normalizeProvider(A.region)()) || (() => {
        throw new Error("expected `region` to be configured for `aws.auth#sigv4`");
      })()
    };
  };
  NI2.defaultCognitoIdentityHttpAuthSchemeParametersProvider = sR4;
  function rR4(A) {
    return {
      schemeId: "aws.auth#sigv4",
      signingProperties: {
        name: "cognito-identity",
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
  function GL1(A) {
    return {
      schemeId: "smithy.api#noAuth"
    };
  }
  var oR4 = A => {
    let B = [];
    switch (A.operation) {
      case "GetCredentialsForIdentity":
        {
          B.push(GL1(A));
          break;
        }
      case "GetId":
        {
          B.push(GL1(A));
          break;
        }
      case "GetOpenIdToken":
        {
          B.push(GL1(A));
          break;
        }
      case "UnlinkIdentity":
        {
          B.push(GL1(A));
          break;
        }
      default:
        B.push(rR4(A));
    }
    return B;
  };
  NI2.defaultCognitoIdentityHttpAuthSchemeProvider = oR4;
  var tR4 = A => {
    let B = aR4.resolveAwsSdkSigV4Config(A);
    return Object.assign(B, {
      authSchemePreference: b70.normalizeProvider(A.authSchemePreference ?? [])
    });
  };
  NI2.resolveHttpAuthSchemeConfig = tR4;
}