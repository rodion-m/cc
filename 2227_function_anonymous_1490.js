tb2 => {
  Object.defineProperty(tb2, "__esModule", {
    value: true
  });
  tb2.getAwsChunkedEncodingStream = undefined;
  var D36 = X1("stream");
  var C36 = (A, B) => {
    let {
      base64Encoder: Q,
      bodyLengthChecker: Z,
      checksumAlgorithmFn: G,
      checksumLocationName: Y,
      streamHasher: I
    } = B;
    let W = Q !== undefined && G !== undefined && Y !== undefined && I !== undefined;
    let J = W ? I(G, A) : undefined;
    let X = new D36.Readable({
      read: () => {}
    });
    A.on("data", F => {
      let V = Z(F) || 0;
      X.push(`${V.toString(16)}\r
`);
      X.push(F);
      X.push(`\r
`);
    });
    A.on("end", async () => {
      X.push(`0\r
`);
      if (W) {
        let F = Q(await J);
        X.push(`${Y}:${F}\r
`);
        X.push(`\r
`);
      }
      X.push(null);
    });
    return X;
  };
  tb2.getAwsChunkedEncodingStream = C36;
}