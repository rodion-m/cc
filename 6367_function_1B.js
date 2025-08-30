function _1B(A) {
  let B;
  try {
    B = mS6(A);
  } catch (G) {
    return true;
  }
  let Q = gS6(A);
  let Z = true;
  for (let G of B) {
    if (dS6(G)) {
      return true;
    }
    if (!uS6(G)) {
      Z = false;
    }
  }
  if (Q && !Z) {
    return true;
  }
  return false;
}