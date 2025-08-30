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