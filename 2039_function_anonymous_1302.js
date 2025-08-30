iU2 => {
  Object.defineProperty(iU2, "__esModule", {
    value: true
  });
  iU2.resolveRuntimeExtensions = undefined;
  var dU2 = EM1();
  var cU2 = bz();
  var lU2 = k5();
  var pU2 = mU2();
  var Gd4 = (A, B) => {
    let Q = Object.assign(dU2.getAwsRegionExtensionConfiguration(A), lU2.getDefaultExtensionConfiguration(A), cU2.getHttpHandlerExtensionConfiguration(A), pU2.getHttpAuthExtensionConfiguration(A));
    B.forEach(Z => Z.configure(Q));
    return Object.assign(A, dU2.resolveAwsRegionExtensionConfiguration(Q), lU2.resolveDefaultRuntimeConfig(Q), cU2.resolveHttpHandlerRuntimeConfig(Q), pU2.resolveHttpAuthRuntimeConfig(Q));
  };
  iU2.resolveRuntimeExtensions = Gd4;
}