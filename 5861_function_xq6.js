function xq6(A) {
  try {
    let B = JSON.parse(A);
    return JSON.stringify(B, null, 2);
  } catch {
    return A;
  }
}