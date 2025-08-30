function LP5() {
  let A = HT();
  let B = Uv(A);
  if (B <= llB) {
    return Math.floor(B * 0.8);
  }
  return B - llB;
}