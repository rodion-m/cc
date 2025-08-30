constructor(B, Q, Z, G) {
    super(A.formatMessage(B, Q));
    this.kind = B;
    this.info = Q;
    this.index = Z;
    this.length = G;
    this.name = "QueryError";
  }