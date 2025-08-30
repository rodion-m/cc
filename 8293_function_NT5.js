function NT5(A) {
  if (A.length === 0) {
    return;
  }
  if (A.length === 1) {
    return A[0];
  }
  let B = A.map(Q => ({
    tip: Q,
    sessions: AP0(Q.id)
  }));
  B.sort((Q, Z) => Z.sessions - Q.sessions);
  return B[0]?.tip;
}