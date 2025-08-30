static mergeObjectSync(A, B) {
    let Q = {};
    for (let Z of B) {
      let {
        key: G,
        value: Y
      } = Z;
      if (G.status === "aborted") {
        return tQ;
      }
      if (Y.status === "aborted") {
        return tQ;
      }
      if (G.status === "dirty") {
        A.dirty();
      }
      if (Y.status === "dirty") {
        A.dirty();
      }
      if (G.value !== "__proto__" && (typeof Y.value !== "undefined" || Z.alwaysSet)) {
        Q[G.value] = Y.value;
      }
    }
    return {
      status: A.value,
      value: Q
    };
  }