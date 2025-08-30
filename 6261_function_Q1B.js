async function Q1B() {
  if (zy1) {
    return zy1.default;
  }
  if (RK()) {
    try {
      let Q = await Promise.resolve().then(() => {
        B1B();
        return A1B;
      });
      let Z = Q.sharp || Q.default;
      zy1 = {
        default: Z
      };
      return Z;
    } catch {
      console.warn("Native image processor not available, falling back to sharp");
    }
  }
  let A = await Promise.resolve().then(() => Q1(nR1(), 1));
  let B = A?.default || A;
  zy1 = {
    default: B
  };
  return B;
}