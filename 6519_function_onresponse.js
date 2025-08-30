_onresponse(A) {
    let B = Number(A.id);
    let Q = this._responseHandlers.get(B);
    if (Q === undefined) {
      this._onerror(new Error(`Received a response for an unknown message ID: ${JSON.stringify(A)}`));
      return;
    }
    this._responseHandlers.delete(B);
    this._progressHandlers.delete(B);
    this._cleanupTimeout(B);
    if (MZ1(A)) {
      Q(A);
    } else {
      let Z = new qV(A.error.code, A.error.message, A.error.data);
      Q(Z);
    }
  }