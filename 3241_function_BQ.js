function _BQ(A) {
  return P0.matchAll(/\w+|\[(\w*)]/g, A).map(B => {
    if (B[0] === "[]") {
      return "";
    } else {
      return B[1] || B[0];
    }
  });
}