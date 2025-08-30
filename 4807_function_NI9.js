function NI9(A, B) {
  let Q = [...A, ...B];
  return Array.from(new Set(Q));
}