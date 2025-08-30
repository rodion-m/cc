async call(A, B, Q) {
    let Z = Q.includes("--force");
    let Y = Q.filter(W => !W.startsWith("--"))[0];
    let {
      unmount: I
    } = K5(z4.default.createElement(DS5, {
      onDone: () => {
        I();
        A();
      },
      force: Z,
      target: Y
    }));
  }