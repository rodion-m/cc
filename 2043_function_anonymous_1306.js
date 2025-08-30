vE2 => {
  Object.defineProperty(vE2, "__esModule", {
    value: true
  });
  vE2.resolveHttpAuthSchemeConfig = vE2.defaultSSOHttpAuthSchemeProvider = vE2.defaultSSOHttpAuthSchemeParametersProvider = undefined;
  var Rc4 = iK();
  var pG0 = D8();
  var Tc4 = async (A, B, Q) => {
    return {
      operation: pG0.getSmithyContext(B).operation,
      region: (await pG0.normalizeProvider(A.region)()) || (() => {
        throw new Error("expected `region` to be configured for `aws.auth#sigv4`");
      })()
    };
  };
  vE2.defaultSSOHttpAuthSchemeParametersProvider = Tc4;
  function Pc4(A) {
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
  function LM1(A) {
    return {
      schemeId: "smithy.api#noAuth"
    };
  }
  var Sc4 = A => {
    let B = [];
    switch (A.operation) {
      case "GetRoleCredentials":
        {
          B.push(LM1(A));
          break;
        }
      case "ListAccountRoles":
        {
          B.push(LM1(A));
          break;
        }
      case "ListAccounts":
        {
          B.push(LM1(A));
          break;
        }
      case "Logout":
        {
          B.push(LM1(A));
          break;
        }
      default:
        B.push(Pc4(A));
    }
    return B;
  };
  vE2.defaultSSOHttpAuthSchemeProvider = Sc4;
  var jc4 = A => {
    let B = Rc4.resolveAwsSdkSigV4Config(A);
    return Object.assign(B, {
      authSchemePreference: pG0.normalizeProvider(A.authSchemePreference ?? [])
    });
  };
  vE2.resolveHttpAuthSchemeConfig = jc4;
}