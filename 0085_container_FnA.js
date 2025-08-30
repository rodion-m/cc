class FnA extends NG {
    constructor(A) {
      super(A);
      this.name = "MissingUpstreamError";
      this.message = A || "No upstream has been added to the BalancedPool";
      this.code = "UND_ERR_BPL_MISSING_UPSTREAM";
    }
  }