(A, B) => {
  if ("borderStyle" in B) {
    let Q = B.borderStyle ? 1 : 0;
    if (B.borderTop !== false) {
      A.setBorder(O_, Q);
    }
    if (B.borderBottom !== false) {
      A.setBorder(R_, Q);
    }
    if (B.borderLeft !== false) {
      A.setBorder(vL, Q);
    }
    if (B.borderRight !== false) {
      A.setBorder(bL, Q);
    }
  }
}