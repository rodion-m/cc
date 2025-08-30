A => {
  if (A.options) {
    A.options = {
      ...A.options
    };
    delete A.options.headers;
  }
  if (A.headers) {
    A.headers = Object.fromEntries((A.headers instanceof Headers ? [...A.headers] : Object.entries(A.headers)).map(([B, Q]) => [B, B.toLowerCase() === "x-api-key" || B.toLowerCase() === "authorization" || B.toLowerCase() === "cookie" || B.toLowerCase() === "set-cookie" ? "***" : Q]));
  }
  if ("retryOfRequestLogID" in A) {
    if (A.retryOfRequestLogID) {
      A.retryOf = A.retryOfRequestLogID;
    }
    delete A.retryOfRequestLogID;
  }
  return A;
}