KDB => {
  Object.defineProperty(KDB, "__esModule", {
    value: true
  });
  KDB.createLoggingPartialSuccessResponseHandler = undefined;
  var C25 = F9();
  function U25(A) {
    return Object.prototype.hasOwnProperty.call(A, "partialSuccess");
  }
  function E25() {
    return {
      handleResponse(A) {
        if (A == null || !U25(A) || A.partialSuccess == null || Object.keys(A.partialSuccess).length === 0) {
          return;
        }
        C25.diag.warn("Received Partial Success response:", JSON.stringify(A.partialSuccess));
      }
    };
  }
  KDB.createLoggingPartialSuccessResponseHandler = E25;
}