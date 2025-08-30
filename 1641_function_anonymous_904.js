pMA => {
  Object.defineProperty(pMA, "__esModule", {
    value: true
  });
  pMA.resolveHttpAuthSchemeConfig = pMA.defaultSSOHttpAuthSchemeProvider = pMA.defaultSSOHttpAuthSchemeParametersProvider = undefined;
  var zP9 = MW();
  var z10 = D8();
  var DP9 = async (A, B, Q) => {
    return {
      operation: z10.getSmithyContext(B).operation,
      region: (await z10.normalizeProvider(A.region)()) || (() => {
        throw new Error("expected `region` to be configured for `aws.auth#sigv4`");
      })()
    };
  };
  pMA.defaultSSOHttpAuthSchemeParametersProvider = DP9;
  function CP9(A) {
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
  function FU1(A) {
    return {
      schemeId: "smithy.api#noAuth"
    };
  }
  var UP9 = A => {
    let B = [];
    switch (A.operation) {
      case "GetRoleCredentials":
        {
          B.push(FU1(A));
          break;
        }
      case "ListAccountRoles":
        {
          B.push(FU1(A));
          break;
        }
      case "ListAccounts":
        {
          B.push(FU1(A));
          break;
        }
      case "Logout":
        {
          B.push(FU1(A));
          break;
        }
      default:
        B.push(CP9(A));
    }
    return B;
  };
  pMA.defaultSSOHttpAuthSchemeProvider = UP9;
  var EP9 = A => {
    let B = zP9.resolveAwsSdkSigV4Config(A);
    return Object.assign(B, {
      authSchemePreference: z10.normalizeProvider(A.authSchemePreference ?? [])
    });
  };
  pMA.resolveHttpAuthSchemeConfig = EP9;
}