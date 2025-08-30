startLocalListener(A) {
    this.localServer.on("request", this.handleRedirect.bind(this));
    this.localServer.on("error", this.handleError.bind(this));
    A();
  }