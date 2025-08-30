A => {
  let B = "";
  for (let Q = 0; Q < A; Q++) {
    B += rM2 + (Q < A - 1 ? aM2() : "");
  }
  if (A) {
    B += sM2;
  }
  return B;
}