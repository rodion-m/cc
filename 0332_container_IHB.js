class IHB extends B11 {
    record(A, B, Q) {
      if (A < 0) {
        A11.diag.warn(`negative value provided to histogram ${this._descriptor.name}: ${A}`);
        return;
      }
      this._record(A, B, Q);
    }
  }