n72 => {
  Object.defineProperty(n72, "__esModule", {
    value: true
  });
  n72.resolveHttpAuthRuntimeConfig = n72.getHttpAuthExtensionConfiguration = undefined;
  var sw4 = A => {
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
  n72.getHttpAuthExtensionConfiguration = sw4;
  var rw4 = A => {
    return {
      httpAuthSchemes: A.httpAuthSchemes(),
      httpAuthSchemeProvider: A.httpAuthSchemeProvider(),
      credentials: A.credentials()
    };
  };
  n72.resolveHttpAuthRuntimeConfig = rw4;
}