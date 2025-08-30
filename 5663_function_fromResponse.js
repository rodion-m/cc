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