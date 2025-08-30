We0 => {
  Object.defineProperty(We0, "__esModule", {
    value: true
  });
  We0.captureError = We0.errorContext = undefined;
  var Ie0 = Fp();
  var hf = null;
  function zfQ(A) {
    if (Ie0.config.useDeprecatedSynchronousErrorHandling) {
      var B = !hf;
      if (B) {
        hf = {
          errorThrown: false,
          error: null
        };
      }
      A();
      if (B) {
        var Q = hf;
        var Z = Q.errorThrown;
        var G = Q.error;
        hf = null;
        if (Z) {
          throw G;
        }
      }
    } else {
      A();
    }
  }
  We0.errorContext = zfQ;
  function DfQ(A) {
    if (Ie0.config.useDeprecatedSynchronousErrorHandling && hf) {
      hf.errorThrown = true;
      hf.error = A;
    }
  }
  We0.captureError = DfQ;
}