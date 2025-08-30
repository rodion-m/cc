UpA => {
  Object.defineProperty(UpA, "__esModule", {
    value: true
  });
  UpA.resolveHttpAuthRuntimeConfig = UpA.getHttpAuthExtensionConfiguration = undefined;
  var nA4 = A => {
    let {
      httpAuthSchemes: B,
      httpAuthSchemeProvider: Q,
      credentials: Z
    } = A;
    return {
      setHttpAuthScheme(G) {
        let Y = B.findIndex(I => I.schemeId === G.schemeId);
        if (Y === -1) {
          B.push(G);
        } else {
          B.splice(Y, 1, G);
        }
      },
      httpAuthSchemes() {
        return B;
      },
      setHttpAuthSchemeProvider(G) {
        Q = G;
      },
      httpAuthSchemeProvider() {
        return Q;
      },
      setCredentials(G) {
        Z = G;
      },
      credentials() {
        return Z;
      }
    };
  };
  UpA.getHttpAuthExtensionConfiguration = nA4;
  var aA4 = A => {
    return {
      httpAuthSchemes: A.httpAuthSchemes(),
      httpAuthSchemeProvider: A.httpAuthSchemeProvider(),
      credentials: A.credentials()
    };
  };
  UpA.resolveHttpAuthRuntimeConfig = aA4;
}