function E1B() {
  let A = ZN();
  return Array.from(A.values()).filter(B => B.status !== "running" && !B.completionStatusSentInAttachment);
}