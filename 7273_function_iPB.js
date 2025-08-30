function iPB() {
  return gN2().map(A => {
    let B = {
      ...A
    };
    if (B && typeof B.error === "string") {
      B.error = p11(B.error);
    }
    return B;
  });
}