MpA => {
  Object.defineProperty(MpA, "__esModule", {
    value: true
  });
  MpA.resolveRuntimeExtensions = undefined;
  var wpA = R41();
  var qpA = w$1();
  var NpA = qG();
  var LpA = $pA();
  var rA4 = (A, B) => {
    let Q = Object.assign(wpA.getAwsRegionExtensionConfiguration(A), NpA.getDefaultExtensionConfiguration(A), qpA.getHttpHandlerExtensionConfiguration(A), LpA.getHttpAuthExtensionConfiguration(A));
    B.forEach(Z => Z.configure(Q));
    return Object.assign(A, wpA.resolveAwsRegionExtensionConfiguration(Q), NpA.resolveDefaultRuntimeConfig(Q), qpA.resolveHttpHandlerRuntimeConfig(Q), LpA.resolveHttpAuthRuntimeConfig(Q));
  };
  MpA.resolveRuntimeExtensions = rA4;
}