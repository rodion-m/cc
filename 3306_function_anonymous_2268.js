(A, B) => Q => {
  Q = new URL(Q, i5.origin);
  return A.protocol === Q.protocol && A.host === Q.host && (B || A.port === Q.port);
}