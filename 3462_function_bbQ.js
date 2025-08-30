async (A, B, Q) => {
  return (await wK1(A, {
    maxBuffer: B
  })).toString(Q);
}