function HL5(A) {
  let B = ch1(A);
  let Q = M1();
  if (!Q.existsSync(B)) {
    Q.mkdirSync(B);
  }
  return B;
}