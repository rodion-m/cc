pPA => {
  Object.defineProperty(pPA, "__esModule", {
    value: true
  });
  pPA.resolveRuntimeExtensions = undefined;
  var mPA = p91();
  var dPA = jK();
  var cPA = V6();
  var lPA = uPA();
  var ek9 = (A, B) => {
    let Q = Object.assign(mPA.getAwsRegionExtensionConfiguration(A), cPA.getDefaultExtensionConfiguration(A), dPA.getHttpHandlerExtensionConfiguration(A), lPA.getHttpAuthExtensionConfiguration(A));
    B.forEach(Z => Z.configure(Q));
    return Object.assign(A, mPA.resolveAwsRegionExtensionConfiguration(Q), cPA.resolveDefaultRuntimeConfig(Q), dPA.resolveHttpHandlerRuntimeConfig(Q), lPA.resolveHttpAuthRuntimeConfig(Q));
  };
  pPA.resolveRuntimeExtensions = ek9;
}