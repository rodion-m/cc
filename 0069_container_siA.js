class siA extends NG {
    constructor(A) {
      super(A);
      this.name = "ConnectTimeoutError";
      this.message = A || "Connect Timeout Error";
      this.code = "UND_ERR_CONNECT_TIMEOUT";
    }
  }