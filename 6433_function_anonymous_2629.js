function (A) {
  return A.map(function (B, Q) {
    if (Q == 0) {
      return B;
    } else {
      return B.replace(/^\s+/, "");
    }
  }).join("");
}