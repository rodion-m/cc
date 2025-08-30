iI2 => {
  Object.defineProperty(iI2, "__esModule", {
    value: true
  });
  iI2.resolveHttpAuthSchemeConfig = iI2.defaultSSOHttpAuthSchemeProvider = iI2.defaultSSOHttpAuthSchemeParametersProvider = undefined;
  var gT4 = kW();
  var d70 = D8();
  var uT4 = async (A, B, Q) => {
    return {
      operation: d70.getSmithyContext(B).operation,
      region: (await d70.normalizeProvider(A.region)()) || (() => {
        throw new Error("expected `region` to be configured for `aws.auth#sigv4`");
      })()
    };
  };
  iI2.defaultSSOHttpAuthSchemeParametersProvider = uT4;
  function mT4(A) {
    return {
      schemeId: "aws.auth#sigv4",
      signingProperties: {
        name: "awsssoportal",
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
  function IL1(A) {
    return {
      schemeId: "smithy.api#noAuth"
    };
  }
  var dT4 = A => {
    let B = [];
    switch (A.operation) {
      case "GetRoleCredentials":
        {
          B.push(IL1(A));
          break;
        }
      case "ListAccountRoles":
        {
          B.push(IL1(A));
          break;
        }
      case "ListAccounts":
        {
          B.push(IL1(A));
          break;
        }
      case "Logout":
        {
          B.push(IL1(A));
          break;
        }
      default:
        B.push(mT4(A));
    }
    return B;
  };
  iI2.defaultSSOHttpAuthSchemeProvider = dT4;
  var cT4 = A => {
    let B = gT4.resolveAwsSdkSigV4Config(A);
    return Object.assign(B, {
      authSchemePreference: d70.normalizeProvider(A.authSchemePreference ?? [])
    });
  };
  iI2.resolveHttpAuthSchemeConfig = cT4;
}