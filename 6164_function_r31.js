function r31(A, B, Q) {
  let Z = A.length;
  if (Z === 0) {
    return "";
  }
  let G = 0;
  while (G < Z) {
    if (A.charAt(Z - G - 1) === B) {
      G++;
    } else {
      break;
    }
  }
  return A.slice(0, Z - G);
}