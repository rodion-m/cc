#K(A) {
    if (!this.#N) {
      return false;
    }
    let B = A;
    return !!B && B instanceof Promise && B.hasOwnProperty("__staleWhileFetching") && B.__abortController instanceof SH1;
  }