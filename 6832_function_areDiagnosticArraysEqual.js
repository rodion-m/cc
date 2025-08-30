areDiagnosticArraysEqual(A, B) {
    if (A.length !== B.length) {
      return false;
    }
    return A.every(Q => B.some(Z => this.areDiagnosticsEqual(Q, Z))) && B.every(Q => A.some(Z => this.areDiagnosticsEqual(Z, Q)));
  }