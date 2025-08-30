validateAndRespond(A, B, Q) {
    if (!A) {
      Q.writeHead(400);
      Q.end("Authorization code not found");
      this.reject(new Error("No authorization code received"));
      return;
    }
    if (B !== this.expectedState) {
      Q.writeHead(400);
      Q.end("Invalid state parameter");
      this.reject(new Error("Invalid state parameter"));
      return;
    }
    this.pendingResponse = Q;
    this.resolve(A);
  }