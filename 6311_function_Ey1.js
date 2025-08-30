function Ey1(A) {
  A.forEach(B => {
    try {
      B();
    } catch (Q) {
      w1(Q);
    }
  });
}