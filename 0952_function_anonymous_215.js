od0 => {
  Object.defineProperty(od0, "__esModule", {
    value: true
  });
  var rd0 = dF1();
  function XUQ(A, B, Q = [B], Z = "npm") {
    let G = A._metadata || {};
    if (!G.sdk) {
      G.sdk = {
        name: `sentry.javascript.${B}`,
        packages: Q.map(Y => ({
          name: `${Z}:@sentry/${Y}`,
          version: rd0.SDK_VERSION
        })),
        version: rd0.SDK_VERSION
      };
    }
    A._metadata = G;
  }
  od0.applySdkMetadata = XUQ;
}