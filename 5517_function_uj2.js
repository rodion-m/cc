function uj2({
  placeholder: A,
  value: B,
  showCursor: Q,
  focus: Z,
  terminalFocus: G = true
}) {
  let Y = undefined;
  if (A) {
    Y = o1.dim(A);
    if (Q && Z && G) {
      Y = A.length > 0 ? o1.inverse(A[0]) + o1.dim(A.slice(1)) : o1.inverse(" ");
    }
  }
  let I = B.length === 0 && Boolean(A);
  return {
    renderedPlaceholder: Y,
    showPlaceholder: I
  };
}