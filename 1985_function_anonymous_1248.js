TF2 => {
  Object.defineProperty(TF2, "__esModule", {
    value: true
  });
  TF2.resolveHttpAuthRuntimeConfig = TF2.getHttpAuthExtensionConfiguration = undefined;
  var hy4 = A => {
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
  TF2.getHttpAuthExtensionConfiguration = hy4;
  var gy4 = A => {
    return {
      httpAuthSchemes: A.httpAuthSchemes(),
      httpAuthSchemeProvider: A.httpAuthSchemeProvider(),
      credentials: A.credentials()
    };
  };
  TF2.resolveHttpAuthRuntimeConfig = gy4;
}