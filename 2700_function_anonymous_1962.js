Y$B => {
  Object.defineProperty(Y$B, "__esModule", {
    value: true
  });
  Y$B.ConnectivityState = undefined;
  var G$B;
  (function (A) {
    A[A.IDLE = 0] = "IDLE";
    A[A.CONNECTING = 1] = "CONNECTING";
    A[A.READY = 2] = "READY";
    A[A.TRANSIENT_FAILURE = 3] = "TRANSIENT_FAILURE";
    A[A.SHUTDOWN = 4] = "SHUTDOWN";
  })(G$B || (Y$B.ConnectivityState = G$B = {}));
}