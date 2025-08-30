async *encode() {
    yield this.headers;
    let {
      value: A
    } = this;
    if (P0.isTypedArray(A)) {
      yield A;
    } else {
      yield* TX1(A);
    }
    yield rQQ;
  }