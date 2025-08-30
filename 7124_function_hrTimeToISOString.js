hrTimeToISOString(A) {
    let [B, Q] = A;
    return new Date(B * 1000 + Q / 1000000).toISOString();
  }