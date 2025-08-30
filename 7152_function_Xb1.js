function Xb1(A) {
  if (A.messages.length > 0) {
    let B = A.messages[0];
    if (B && "sessionId" in B) {
      PX5(B.sessionId, i2());
    }
  }
}