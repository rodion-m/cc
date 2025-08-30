class UQ0 extends NG {
    constructor(A) {
      super(A);
      this.name = "AbortError";
      this.message = A || "The operation was aborted";
    }
  }