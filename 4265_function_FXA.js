(A, B) => {
  if (Ry(B)) {
    return {
      success: true,
      data: B.value
    };
  } else {
    if (!A.common.issues.length) {
      throw new Error("Validation failed but no issues detected.");
    }
    return {
      success: false,
      get error() {
        if (this._error) {
          return this._error;
        }
        let Q = new PK(A.common.issues);
        this._error = Q;
        return this._error;
      }
    };
  }
}