function AAQ(A) {
  let B;
  if (typeof ArrayBuffer !== "undefined" && ArrayBuffer.isView) {
    B = ArrayBuffer.isView(A);
  } else {
    B = A && A.buffer && ny0(A.buffer);
  }
  return B;
}