static source() {
    let A;
    return {
      token: new tm1(function Q(Z) {
        A = Z;
      }),
      cancel: A
    };
  }