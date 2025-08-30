class qM0 {
  localServer;
  port = 0;
  promiseResolver = null;
  promiseRejecter = null;
  expectedState = null;
  pendingResponse = null;
  constructor() {
    this.localServer = ryB.createServer();
  }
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
  getPort() {
    return this.port;
  }
  hasPendingResponse() {
    return this.pendingResponse !== null;
  }
  async waitForAuthorization(A, B) {
    return new Promise((Q, Z) => {
      this.promiseResolver = Q;
      this.promiseRejecter = Z;
      this.expectedState = A;
      this.startLocalListener(B);
    });
  }
  handleSuccessRedirect(A) {
    if (!this.pendingResponse) {
      return;
    }
    let B = xR(A) ? t6().CLAUDEAI_SUCCESS_URL : t6().CONSOLE_SUCCESS_URL;
    this.pendingResponse.writeHead(302, {
      Location: B
    });
    this.pendingResponse.end();
    this.pendingResponse = null;
    J1("tengu_oauth_automatic_redirect", {});
  }
  handleErrorRedirect() {
    if (!this.pendingResponse) {
      return;
    }
    let A = t6().CLAUDEAI_SUCCESS_URL;
    this.pendingResponse.writeHead(302, {
      Location: A
    });
    this.pendingResponse.end();
    this.pendingResponse = null;
    J1("tengu_oauth_automatic_redirect_error", {});
  }
  startLocalListener(A) {
    this.localServer.on("request", this.handleRedirect.bind(this));
    this.localServer.on("error", this.handleError.bind(this));
    A();
  }
  handleRedirect(A, B) {
    let Q = oyB.parse(A.url || "", true);
    if (Q.pathname !== "/callback") {
      B.writeHead(404);
      B.end();
      return;
    }
    let Z = Q.query.code;
    let G = Q.query.state;
    this.validateAndRespond(Z, G, B);
  }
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
  handleError(A) {
    w1(A);
    this.close();
    this.reject(A);
  }
  resolve(A) {
    if (this.promiseResolver) {
      this.promiseResolver(A);
      this.promiseResolver = null;
      this.promiseRejecter = null;
    }
  }
  reject(A) {
    if (this.promiseRejecter) {
      this.promiseRejecter(A);
      this.promiseResolver = null;
      this.promiseRejecter = null;
    }
  }
  close() {
    if (this.pendingResponse) {
      this.handleErrorRedirect();
    }
    if (this.localServer) {
      this.localServer.removeAllListeners();
      this.localServer.close();
    }
  }
}