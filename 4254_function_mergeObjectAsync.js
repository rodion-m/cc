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