async call(A, B) {
    return YO.createElement(DU5, {
      onDone: A,
      onResume: (Z, G) => {
        B.resume?.(Z, G);
        A(undefined, {
          skipMessage: true
        });
      }
    });
  }