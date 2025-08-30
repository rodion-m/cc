A => {
  let B = xbQ(A);
  if (UK1(B)) {
    throw new TypeError("The `input` option cannot be a stream in sync mode");
  }
  return B;
}