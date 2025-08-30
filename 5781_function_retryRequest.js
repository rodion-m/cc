async retryRequest(A, B, Q, Z) {
    let G;
    let Y = Z?.get("retry-after-ms");
    if (Y) {
      let W = parseFloat(Y);
      if (!Number.isNaN(W)) {
        G = W;
      }
    }
    let I = Z?.get("retry-after");
    if (I && !G) {
      let W = parseFloat(I);
      if (!Number.isNaN(W)) {
        G = W * 1000;
      } else {
        G = Date.parse(I) - Date.now();
      }
    }
    if (!G || !(G >= 0) || !(G < 60000)) {
      let W = A.maxRetries ?? this.maxRetries;
      G = this.calculateDefaultRetryTimeoutMillis(B, W);
    }
    await Xy2(G);
    return this.makeRequest(A, B - 1, Q);
  }