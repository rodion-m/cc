function (A) {
  A[A.ConnectionClosed = -32000] = "ConnectionClosed";
  A[A.RequestTimeout = -32001] = "RequestTimeout";
  A[A.ParseError = -32700] = "ParseError";
  A[A.InvalidRequest = -32600] = "InvalidRequest";
  A[A.MethodNotFound = -32601] = "MethodNotFound";
  A[A.InvalidParams = -32602] = "InvalidParams";
  A[A.InternalError = -32603] = "InternalError";
}