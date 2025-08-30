Om0 => {
  Object.defineProperty(Om0, "__esModule", {
    value: true
  });
  Om0.SpanStatus = undefined;
  (function (A) {
    A.Ok = "ok";
    let Q = "deadline_exceeded";
    A.DeadlineExceeded = Q;
    let Z = "unauthenticated";
    A.Unauthenticated = Z;
    let G = "permission_denied";
    A.PermissionDenied = G;
    let Y = "not_found";
    A.NotFound = Y;
    let I = "resource_exhausted";
    A.ResourceExhausted = I;
    let W = "invalid_argument";
    A.InvalidArgument = W;
    let J = "unimplemented";
    A.Unimplemented = J;
    let X = "unavailable";
    A.Unavailable = X;
    let F = "internal_error";
    A.InternalError = F;
    let V = "unknown_error";
    A.UnknownError = V;
    let K = "cancelled";
    A.Cancelled = K;
    let H = "already_exists";
    A.AlreadyExists = H;
    let z = "failed_precondition";
    A.FailedPrecondition = z;
    let D = "aborted";
    A.Aborted = D;
    let C = "out_of_range";
    A.OutOfRange = C;
    let w = "data_loss";
    A.DataLoss = w;
  })(Om0.SpanStatus ||= {});
  function Il1(A) {
    if (A < 400 && A >= 100) {
      return "ok";
    }
    if (A >= 400 && A < 500) {
      switch (A) {
        case 401:
          return "unauthenticated";
        case 403:
          return "permission_denied";
        case 404:
          return "not_found";
        case 409:
          return "already_exists";
        case 413:
          return "failed_precondition";
        case 429:
          return "resource_exhausted";
        default:
          return "invalid_argument";
      }
    }
    if (A >= 500 && A < 600) {
      switch (A) {
        case 501:
          return "unimplemented";
        case 503:
          return "unavailable";
        case 504:
          return "deadline_exceeded";
        default:
          return "internal_error";
      }
    }
    return "unknown_error";
  }
  var VHQ = Il1;
  function KHQ(A, B) {
    A.setTag("http.status_code", String(B));
    A.setData("http.response.status_code", B);
    let Q = Il1(B);
    if (Q !== "unknown_error") {
      A.setStatus(Q);
    }
  }
  Om0.getSpanStatusFromHttpCode = Il1;
  Om0.setHttpStatus = KHQ;
  Om0.spanStatusfromHttpCode = VHQ;
}