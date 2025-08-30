function Iy2(A) {
  if (!A) {
    return true;
  }
  for (let B in A) {
    return false;
  }
  return true;
}