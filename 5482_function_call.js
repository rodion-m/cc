async call(A, B) {
    let Q = await vW0(B.options.theme);
    A(Q);
    return null;
  }