({
  value: A
}, B) => {
  let Q = B[0].toUpperCase() + B.slice(1);
  return {
    get: () => A,
    set(Z) {
      this[Q] = Z;
    }
  };
}