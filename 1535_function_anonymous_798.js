FzA => {
  Object.defineProperty(FzA, "__esModule", {
    value: true
  });
  FzA.headStream = VF9;
  async function VF9(A, B) {
    let Z = 0;
    let G = [];
    let Y = A.getReader();
    let I = false;
    while (!I) {
      let {
        done: X,
        value: F
      } = await Y.read();
      if (F) {
        G.push(F);
        Z += F?.byteLength ?? 0;
      }
      if (Z >= B) {
        break;
      }
      I = X;
    }
    Y.releaseLock();
    let W = new Uint8Array(Math.min(B, Z));
    let J = 0;
    for (let X of G) {
      if (X.byteLength > W.byteLength - J) {
        W.set(X.subarray(0, W.byteLength - J), J);
        break;
      } else {
        W.set(X, J);
      }
      J += X.length;
    }
    return W;
  }
}