async function Cy2(A) {
  if (A === null || typeof A !== "object") {
    return;
  }
  if (A[Symbol.asyncIterator]) {
    await A[Symbol.asyncIterator]().return?.();
    return;
  }
  let B = A.getReader();
  let Q = B.cancel();
  B.releaseLock();
  await Q;
}