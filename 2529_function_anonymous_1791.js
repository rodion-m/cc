w7B => {
  Object.defineProperty(w7B, "__esModule", {
    value: true
  });
  w7B.globalErrorHandler = w7B.setGlobalErrorHandler = undefined;
  var jm6 = IE0();
  var $7B = jm6.loggingErrorHandler();
  function ym6(A) {
    $7B = A;
  }
  w7B.setGlobalErrorHandler = ym6;
  function km6(A) {
    try {
      $7B(A);
    } catch {}
  }
  w7B.globalErrorHandler = km6;
}