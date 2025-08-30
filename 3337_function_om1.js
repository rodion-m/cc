function om1(A) {
  if (A.cancelToken) {
    A.cancelToken.throwIfRequested();
  }
  if (A.signal && A.signal.aborted) {
    throw new oH(null, A);
  }
}