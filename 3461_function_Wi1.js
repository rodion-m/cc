(A, {
  encoding: B,
  buffer: Q,
  maxBuffer: Z
}) => {
  if (!A || !Q) {
    return;
  }
  if (B === "utf8" || B === "utf-8") {
    return Yi1(A, {
      maxBuffer: Z
    });
  }
  if (B === null || B === "buffer") {
    return wK1(A, {
      maxBuffer: Z
    });
  }
  return bbQ(A, Z, B);
}