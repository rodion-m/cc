function e6A(A, B) {
  try {
    if (!A || A.trim() === "") {
      return JSON.stringify([B], null, 4);
    }
    let Q = Hs1(A);
    if (Array.isArray(Q)) {
      let Z = Q.length;
      let I = r6A(A, Z === 0 ? [0] : [Z], B, {
        formattingOptions: {
          insertSpaces: true,
          tabSize: 4
        },
        isArrayInsertion: true
      });
      if (!I || I.length === 0) {
        let W = [...Q, B];
        return JSON.stringify(W, null, 4);
      }
      return o6A(A, I);
    } else {
      return JSON.stringify([B], null, 4);
    }
  } catch (Q) {
    w1(Q);
    return JSON.stringify([B], null, 4);
  }
}