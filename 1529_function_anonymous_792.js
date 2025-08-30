lHA => {
  Object.defineProperty(lHA, "__esModule", {
    value: true
  });
  lHA.createChecksumStream = undefined;
  var lX9 = An();
  var pX9 = uy();
  var iX9 = cHA();
  var nX9 = ({
    expectedChecksum: A,
    checksum: B,
    source: Q,
    checksumSourceLocation: Z,
    base64Encoder: G
  }) => {
    if (!pX9.isReadableStream(Q)) {
      throw new Error(`@smithy/util-stream: unsupported source type ${Q?.constructor?.name ?? Q} in ChecksumStream.`);
    }
    let W = G ?? lX9.toBase64;
    if (typeof TransformStream !== "function") {
      throw new Error("@smithy/util-stream: unable to instantiate ChecksumStream because API unavailable: ReadableStream/TransformStream.");
    }
    let J = new TransformStream({
      start() {},
      async transform(F, V) {
        B.update(F);
        V.enqueue(F);
      },
      async flush(F) {
        let V = await B.digest();
        let K = W(V);
        if (A !== K) {
          let H = new Error(`Checksum mismatch: expected "${A}" but received "${K}" in response header "${Z}".`);
          F.error(H);
        } else {
          F.terminate();
        }
      }
    });
    Q.pipeThrough(J);
    let X = J.readable;
    Object.setPrototypeOf(X, iX9.ChecksumStream.prototype);
    return X;
  };
  lHA.createChecksumStream = nX9;
}