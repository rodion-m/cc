class DnA extends NG {
    constructor(A, B, Q) {
      super(B, {
        cause: A,
        ...(Q ?? {})
      });
      this.name = "SecureProxyConnectionError";
      this.message = B || "Secure Proxy Connection failed";
      this.code = "UND_ERR_PRX_TLS";
      this.cause = A;
    }
  }