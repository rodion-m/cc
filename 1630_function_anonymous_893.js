lLA => {
  Object.defineProperty(lLA, "__esModule", {
    value: true
  });
  lLA.isStreamingPayload = undefined;
  var wR9 = X1("stream");
  var qR9 = A => A?.body instanceof wR9.Readable || typeof ReadableStream !== "undefined" && A?.body instanceof ReadableStream;
  lLA.isStreamingPayload = qR9;
}