function CA2(A) {
  let B = IX4();
  if (B !== null && B.name) {
    if (A) {
      return B.displayName ?? B.name;
    } else {
      return B.name;
    }
  }
  if (OG()) {
    let {
      hasAccess: Q
    } = Eg();
    if (Q) {
      return hk.value;
    }
  }
  return;
}