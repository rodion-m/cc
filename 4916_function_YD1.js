function YD1(A) {
  if (A === null) {
    return false;
  }
  let B = 300000;
  return Date.now() + B >= A;
}