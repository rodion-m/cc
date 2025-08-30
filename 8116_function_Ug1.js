function Ug1(A, {
  errors: B = 0,
  currentLocation: Q = 0,
  expectedLocation: Z = 0,
  distance: G = i9.distance,
  ignoreLocation: Y = i9.ignoreLocation
} = {}) {
  let I = B / A.length;
  if (Y) {
    return I;
  }
  let W = Math.abs(Z - Q);
  if (!G) {
    if (W) {
      return 1;
    } else {
      return I;
    }
  }
  return I + W / G;
}