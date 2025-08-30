et0 => {
  Object.defineProperty(et0, "__esModule", {
    value: true
  });
  et0.reportUnhandledError = undefined;
  var YfQ = Fp();
  var IfQ = Pi1();
  function WfQ(A) {
    IfQ.timeoutProvider.setTimeout(function () {
      var B = YfQ.config.onUnhandledError;
      if (B) {
        B(A);
      } else {
        throw A;
      }
    });
  }
  et0.reportUnhandledError = WfQ;
}