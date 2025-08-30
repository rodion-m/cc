class YV0 extends Error {
    static [(mp2 = yU.GAXIOS_ERROR_SYMBOL, Symbol.hasInstance)](A) {
      if (A && typeof A === "object" && yU.GAXIOS_ERROR_SYMBOL in A && A[yU.GAXIOS_ERROR_SYMBOL] === GV0.pkg.version) {
        return true;
      }
      return Function.prototype[Symbol.hasInstance].call(YV0, A);
    }
    constructor(A, B, Q, Z) {
      super(A);
      this.config = B;
      this.response = Q;
      this.error = Z;
      this[mp2] = GV0.pkg.version;
      this.config = dp2.default(true, {}, B);
      if (this.response) {
        this.response.config = dp2.default(true, {}, this.response.config);
      }
      if (this.response) {
        try {
          this.response.data = OC6(this.config.responseType, this.response?.data);
        } catch (Y) {}
        this.status = this.response.status;
      }
      if (Z && "code" in Z && Z.code) {
        this.code = Z.code;
      }
      if (B.errorRedactor) {
        B.errorRedactor({
          config: this.config,
          response: this.response
        });
      }
    }
  }