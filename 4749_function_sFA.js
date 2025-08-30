A => {
  let B = dz1(A).flat();
  if (!B.every(Q => typeof Q === rY9)) {
    throw new TypeError(`Non-string provided as watch path: ${B}`);
  }
  return B.map(eFA);
}