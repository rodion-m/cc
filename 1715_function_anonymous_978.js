IgA => {
  Object.defineProperty(IgA, "__esModule", {
    value: true
  });
  IgA.resolveHttpAuthSchemeConfig = IgA.defaultSSOHttpAuthSchemeProvider = IgA.defaultSSOHttpAuthSchemeParametersProvider = undefined;
  var Ds9 = OW();
  var $20 = D8();
  var Cs9 = async (A, B, Q) => {
    return {
      operation: $20.getSmithyContext(B).operation,
      region: (await $20.normalizeProvider(A.region)()) || (() => {
        throw new Error("expected `region` to be configured for `aws.auth#sigv4`");
      })()
    };
  };
  IgA.defaultSSOHttpAuthSchemeParametersProvider = Cs9;
  function Us9(A) {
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
  function mE1(A) {
    return {
      schemeId: "smithy.api#noAuth"
    };
  }
  var Es9 = A => {
    let B = [];
    switch (A.operation) {
      case "GetRoleCredentials":
        {
          B.push(mE1(A));
          break;
        }
      case "ListAccountRoles":
        {
          B.push(mE1(A));
          break;
        }
      case "ListAccounts":
        {
          B.push(mE1(A));
          break;
        }
      case "Logout":
        {
          B.push(mE1(A));
          break;
        }
      default:
        B.push(Us9(A));
    }
    return B;
  };
  IgA.defaultSSOHttpAuthSchemeProvider = Es9;
  var $s9 = A => {
    let B = Ds9.resolveAwsSdkSigV4Config(A);
    return Object.assign(B, {
      authSchemePreference: $20.normalizeProvider(A.authSchemePreference ?? [])
    });
  };
  IgA.resolveHttpAuthSchemeConfig = $s9;
}