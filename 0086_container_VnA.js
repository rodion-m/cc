class VnA extends Error {
    constructor(A, B, Q) {
      super(A);
      this.name = "HTTPParserError";
      this.code = B ? `HPE_${B}` : undefined;
      this.data = Q ? Q.toString() : undefined;
    }
  }