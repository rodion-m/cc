_onprogress(A) {
    let {
      progressToken: B,
      ...Q
    } = A.params;
    let Z = Number(B);
    let G = this._progressHandlers.get(Z);
    if (!G) {
      this._onerror(new Error(`Received a progress notification for an unknown token: ${JSON.stringify(A)}`));
      return;
    }
    let Y = this._responseHandlers.get(Z);
    let I = this._timeoutInfo.get(Z);
    if (I && Y && I.resetTimeoutOnProgress) {
      try {
        this._resetTimeout(Z);
      } catch (W) {
        Y(W);
        return;
      }
    }
    G(Q);
  }