class to {
  constructor(A, B) {
    this.iterator = A;
    this.controller = B;
  }
  async *decoder() {
    let A = new p_();
    for await (let B of this.iterator) {
      for (let Q of A.decode(B)) {
        yield JSON.parse(Q);
      }
    }
    for (let B of A.flush()) {
      yield JSON.parse(B);
    }
  }
  [Symbol.asyncIterator]() {
    return this.decoder();
  }
  static fromResponse(A, B) {
    if (!A.body) {
      B.abort();
      if (typeof globalThis.navigator !== "undefined" && globalThis.navigator.product === "ReactNative") {
        throw new LQ("The default react-native fetch implementation does not support streaming. Please use expo/fetch: https://docs.expo.dev/versions/latest/sdk/expo/#expofetch-api");
      }
      throw new LQ("Attempted to iterate over a response with no body");
    }
    return new to(P71(A.body), B);
  }
}