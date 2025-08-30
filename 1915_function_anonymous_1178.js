o52 => {
  Object.defineProperty(o52, "__esModule", {
    value: true
  });
  o52.resolveRuntimeExtensions = undefined;
  var n52 = F51();
  var a52 = BV();
  var s52 = u4();
  var r52 = i52();
  var zE4 = (A, B) => {
    let Q = Object.assign(n52.getAwsRegionExtensionConfiguration(A), s52.getDefaultExtensionConfiguration(A), a52.getHttpHandlerExtensionConfiguration(A), r52.getHttpAuthExtensionConfiguration(A));
    B.forEach(Z => Z.configure(Q));
    return Object.assign(A, n52.resolveAwsRegionExtensionConfiguration(Q), s52.resolveDefaultRuntimeConfig(Q), a52.resolveHttpHandlerRuntimeConfig(Q), r52.resolveHttpAuthRuntimeConfig(Q));
  };
  o52.resolveRuntimeExtensions = zE4;
}