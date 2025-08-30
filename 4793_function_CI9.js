function CI9(A) {
  let B = IVA(A);
  if (!B) {
    return;
  }
  let Q = cz1.get(A);
  if (Q && Date.now() - Q < FI9) {
    cz1.delete(A);
    return;
  }
  x1(`Detected change to ${A}`);
  eQ1.forEach(Z => Z(B));
}