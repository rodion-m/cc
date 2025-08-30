function FO1(A, B) {
  let Q = A.lastIndexOf(" -");
  if (Q > 0) {
    let Z = A.substring(0, Q);
    let G = A.substring(Q + 1);
    return `${S81.quote([Z])} ${G} ${S81.quote([B])}`;
  } else {
    return `${S81.quote([A])} ${S81.quote([B])}`;
  }
}