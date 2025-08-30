(A, B = []) => {
  if (!Array.isArray(B)) {
    return [A];
  }
  return [A, ...B];
}