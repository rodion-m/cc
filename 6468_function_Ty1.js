function Ty1({
  i: A,
  width: B,
  hidden: Q
}) {
  if (Q) {
    return null;
  }
  return c4.createElement(O, {
    color: "secondaryText"
  }, A !== undefined ? A.toString().padStart(B) : " ".repeat(B), " ");
}