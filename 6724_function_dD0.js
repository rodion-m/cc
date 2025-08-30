function dD0(A) {
  if (!A) {
    return 0;
  }
  if (typeof A === "string") {
    return f3(A);
  }
  return A.reduce((B, Q) => {
    if (Gx6(Q)) {
      return B + f3(Q.text);
    } else if (Yx6(Q)) {
      return B + Zx6;
    }
    return B;
  }, 0);
}