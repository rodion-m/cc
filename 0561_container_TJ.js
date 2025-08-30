class TJ {
  constructor() {
    this.value = "valid";
  }
  dirty() {
    if (this.value === "valid") {
      this.value = "dirty";
    }
  }
  abort() {
    if (this.value !== "aborted") {
      this.value = "aborted";
    }
  }
  static mergeArray(A, B) {
    let Q = [];
    for (let Z of B) {
      if (Z.status === "aborted") {
        return tQ;
      }
      if (Z.status === "dirty") {
        A.dirty();
      }
      Q.push(Z.value);
    }
    return {
      status: A.value,
      value: Q
    };
  }
  static async mergeObjectAsync(A, B) {
    let Q = [];
    for (let Z of B) {
      let G = await Z.key;
      let Y = await Z.value;
      Q.push({
        key: G,
        value: Y
      });
    }
    return TJ.mergeObjectSync(A, Q);
  }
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
}