class GHB extends B11 {
    add(A, B, Q) {
      if (A < 0) {
        A11.diag.warn(`negative value provided to counter ${this._descriptor.name}: ${A}`);
        return;
      }
      this._record(A, B, Q);
    }
  }