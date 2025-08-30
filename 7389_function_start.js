async start() {
    return new Promise((A, B) => {
      this.localServer.once("error", Q => {
        B(new Error(`Failed to start OAuth callback server: ${Q.message}`));
      });
      this.localServer.listen(0, "localhost", () => {
        let Q = this.localServer.address();
        this.port = Q.port;
        A(this.port);
      });
    });
  }