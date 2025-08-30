(A, B) => {
  for (let [Q, Z] of hbQ) {
    let G = typeof B === "function" ? (...Y) => Reflect.apply(Z.value, B(), Y) : Z.value.bind(B);
    Reflect.defineProperty(A, Q, {
      ...Z,
      value: G
    });
  }
}