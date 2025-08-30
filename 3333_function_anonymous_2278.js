(A, B) => {
  if (A) {
    try {
      Object.defineProperty(A, "name", {
        value: B
      });
    } catch (Q) {}
    Object.defineProperty(A, "adapterName", {
      value: B
    });
  }
}