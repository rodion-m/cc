A => {
    try {
      let B = JSON.parse(A.toString("utf-8"));
      let Q = $M.parse(B);
      this.onmessage?.(Q);
    } catch (B) {
      this.onErrorHandler(B);
    }
  }