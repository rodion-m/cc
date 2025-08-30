function d11(A, B) {
  let Q = Ni1();
  if (!B) {
    Q.delete(A);
    return;
  }
  if (Cv.includes(B)) {
    Q.set(A, B);
  }
}