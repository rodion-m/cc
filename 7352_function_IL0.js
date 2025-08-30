function IL0({
  char: A,
  index: B,
  glimmerIndex: Q,
  messageColor: Z,
  shimmerColor: G
}) {
  let Y = B === Q;
  let I = Math.abs(B - Q) === 1;
  return YL0.createElement(O, {
    color: Y || I ? G : Z
  }, A);
}