A32 => {
  Object.defineProperty(A32, "__esModule", {
    value: true
  });
  A32.resolveRuntimeExtensions = undefined;
  var r72 = F51();
  var o72 = BV();
  var t72 = u4();
  var e72 = s72();
  var tw4 = (A, B) => {
    let Q = Object.assign(r72.getAwsRegionExtensionConfiguration(A), t72.getDefaultExtensionConfiguration(A), o72.getHttpHandlerExtensionConfiguration(A), e72.getHttpAuthExtensionConfiguration(A));
    B.forEach(Z => Z.configure(Q));
    return Object.assign(A, r72.resolveAwsRegionExtensionConfiguration(Q), t72.resolveDefaultRuntimeConfig(Q), o72.resolveHttpHandlerRuntimeConfig(Q), e72.resolveHttpAuthRuntimeConfig(Q));
  };
  A32.resolveRuntimeExtensions = tw4;
}