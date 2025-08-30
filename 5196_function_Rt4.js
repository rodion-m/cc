A => {
  let B = A.split(" ");
  let Q = B.length;
  while (Q > 0) {
    if (B3(B[Q - 1]) > 0) {
      break;
    }
    Q--;
  }
  if (Q === B.length) {
    return A;
  }
  return B.slice(0, Q).join(" ") + B.slice(Q).join("");
}