async function* bQ6(A, B) {
  if (!A.body) {
    B.abort();
    if (typeof globalThis.navigator !== "undefined" && globalThis.navigator.product === "ReactNative") {
      throw new LQ("The default react-native fetch implementation does not support streaming. Please use expo/fetch: https://docs.expo.dev/versions/latest/sdk/expo/#expofetch-api");
    }
    throw new LQ("Attempted to iterate over a response with no body");
  }
  let Q = new Ly2();
  let Z = new p_();
  let G = P71(A.body);
  for await (let Y of fQ6(G)) {
    for (let I of Z.decode(Y)) {
      let W = Q.decode(I);
      if (W) {
        yield W;
      }
    }
  }
  for (let Y of Z.flush()) {
    let I = Q.decode(Y);
    if (I) {
      yield I;
    }
  }
}