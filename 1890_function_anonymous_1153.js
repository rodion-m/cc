X92 => {
  Object.defineProperty(X92, "__esModule", {
    value: true
  });
  X92.resolveHttpAuthSchemeConfig = X92.defaultSSOHttpAuthSchemeProvider = X92.defaultSSOHttpAuthSchemeParametersProvider = undefined;
  var Kz4 = SW();
  var c60 = D8();
  var Hz4 = async (A, B, Q) => {
    return {
      operation: c60.getSmithyContext(B).operation,
      region: (await c60.normalizeProvider(A.region)()) || (() => {
        throw new Error("expected `region` to be configured for `aws.auth#sigv4`");
      })()
    };
  };
  X92.defaultSSOHttpAuthSchemeParametersProvider = Hz4;
  function zz4(A) {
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
  function AN1(A) {
    return {
      schemeId: "smithy.api#noAuth"
    };
  }
  var Dz4 = A => {
    let B = [];
    switch (A.operation) {
      case "GetRoleCredentials":
        {
          B.push(AN1(A));
          break;
        }
      case "ListAccountRoles":
        {
          B.push(AN1(A));
          break;
        }
      case "ListAccounts":
        {
          B.push(AN1(A));
          break;
        }
      case "Logout":
        {
          B.push(AN1(A));
          break;
        }
      default:
        B.push(zz4(A));
    }
    return B;
  };
  X92.defaultSSOHttpAuthSchemeProvider = Dz4;
  var Cz4 = A => {
    let B = Kz4.resolveAwsSdkSigV4Config(A);
    return Object.assign(B, {
      authSchemePreference: c60.normalizeProvider(A.authSchemePreference ?? [])
    });
  };
  X92.resolveHttpAuthSchemeConfig = Cz4;
}