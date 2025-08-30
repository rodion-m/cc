xF2 => {
  Object.defineProperty(xF2, "__esModule", {
    value: true
  });
  xF2.resolveRuntimeExtensions = undefined;
  var jF2 = k51();
  var yF2 = pK();
  var kF2 = K6();
  var _F2 = SF2();
  var my4 = (A, B) => {
    let Q = Object.assign(jF2.getAwsRegionExtensionConfiguration(A), kF2.getDefaultExtensionConfiguration(A), yF2.getHttpHandlerExtensionConfiguration(A), _F2.getHttpAuthExtensionConfiguration(A));
    B.forEach(Z => Z.configure(Q));
    return Object.assign(A, jF2.resolveAwsRegionExtensionConfiguration(Q), kF2.resolveDefaultRuntimeConfig(Q), yF2.resolveHttpHandlerRuntimeConfig(Q), _F2.resolveHttpAuthRuntimeConfig(Q));
  };
  xF2.resolveRuntimeExtensions = my4;
}