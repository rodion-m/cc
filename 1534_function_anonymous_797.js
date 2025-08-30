WzA => {
  Object.defineProperty(WzA, "__esModule", {
    value: true
  });
  WzA.getAwsChunkedEncodingStream = undefined;
  var XF9 = X1("stream");
  var FF9 = (A, B) => {
    let {
      base64Encoder: Q,
      bodyLengthChecker: Z,
      checksumAlgorithmFn: G,
      checksumLocationName: Y,
      streamHasher: I
    } = B;
    let W = Q !== undefined && G !== undefined && Y !== undefined && I !== undefined;
    let J = W ? I(G, A) : undefined;
    let X = new XF9.Readable({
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
  WzA.getAwsChunkedEncodingStream = FF9;
}