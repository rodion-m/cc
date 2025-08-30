async forceFetch(A, B = {}) {
    let Q = await this.fetch(A, B);
    if (Q === undefined) {
      throw new Error("fetch() returned undefined");
    }
    return Q;
  }