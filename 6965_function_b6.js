function _b6(A) {
  return A.map((B, Q) => {
    if (B.type === "user") {
      return yb6(B, Q > A.length - 3);
    } else {
      return kb6(B, Q > A.length - 3);
    }
  });
}