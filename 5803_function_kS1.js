A => ({
  httpStatusCode: A.statusCode,
  requestId: A.headers["x-amzn-requestid"] ?? A.headers["x-amzn-request-id"] ?? A.headers["x-amz-request-id"] ?? "",
  extendedRequestId: A.headers["x-amz-id-2"] ?? "",
  cfId: A.headers["x-amz-cf-id"] ?? ""
})