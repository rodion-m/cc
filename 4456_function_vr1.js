function vr1(A, B) {
  let Q = DN(A);
  let Z = DN(B);
  if (A === B) {
    return {
      valid: true,
      data: A
    };
  } else if (Q === U2.object && Z === U2.object) {
    let G = J6.objectKeys(B);
    let Y = J6.objectKeys(A).filter(W => G.indexOf(W) !== -1);
    let I = {
      ...A,
      ...B
    };
    for (let W of Y) {
      let J = vr1(A[W], B[W]);
      if (!J.valid) {
        return {
          valid: false
        };
      }
      I[W] = J.data;
    }
    return {
      valid: true,
      data: I
    };
  } else if (Q === U2.array && Z === U2.array) {
    if (A.length !== B.length) {
      return {
        valid: false
      };
    }
    let G = [];
    for (let Y = 0; Y < A.length; Y++) {
      let I = A[Y];
      let W = B[Y];
      let J = vr1(I, W);
      if (!J.valid) {
        return {
          valid: false
        };
      }
      G.push(J.data);
    }
    return {
      valid: true,
      data: G
    };
  } else if (Q === U2.date && Z === U2.date && +A === +B) {
    return {
      valid: true,
      data: A
    };
  } else {
    return {
      valid: false
    };
  }
}