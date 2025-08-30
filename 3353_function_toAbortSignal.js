toAbortSignal() {
    let A = new AbortController();
    let B = Q => {
      A.abort(Q);
    };
    this.subscribe(B);
    A.signal.unsubscribe = () => this.unsubscribe(B);
    return A.signal;
  }