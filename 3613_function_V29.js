A => {
  let B = (...Q) => Q.join(" ");
  F29(B, A);
  Object.setPrototypeOf(B, tB1.prototype);
  return B;
}