async function* iQQ(A) {
  if (A.stream) {
    yield* A.stream();
  } else if (A.arrayBuffer) {
    yield await A.arrayBuffer();
  } else if (A[dx0]) {
    yield* A[dx0]();
  } else {
    yield A;
  }
}