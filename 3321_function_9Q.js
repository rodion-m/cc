async function* $9Q(A) {
  if (A[Symbol.asyncIterator]) {
    yield* A;
    return;
  }
  let B = A.getReader();
  try {
    while (true) {
      let {
        done: Q,
        value: Z
      } = await B.read();
      if (Q) {
        break;
      }
      yield Z;
    }
  } finally {
    await B.cancel();
  }
}