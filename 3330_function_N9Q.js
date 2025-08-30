async A => {
  if (A == null) {
    return 0;
  }
  if (P0.isBlob(A)) {
    return A.size;
  }
  if (P0.isSpecCompliantForm(A)) {
    return (await new Request(i5.origin, {
      method: "POST",
      body: A
    }).arrayBuffer()).byteLength;
  }
  if (P0.isArrayBufferView(A) || P0.isArrayBuffer(A)) {
    return A.byteLength;
  }
  if (P0.isURLSearchParams(A)) {
    A = A + "";
  }
  if (P0.isString(A)) {
    return (await w9Q(A)).byteLength;
  }
}