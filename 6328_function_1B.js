function $1B(A) {
  let Q = ZN().get(A);
  if (Q) {
    Q.completionStatusSentInAttachment = true;
  }
}