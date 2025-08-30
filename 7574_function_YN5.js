function YN5(A) {
  if (A.length > ZN5) {
    return false;
  }
  let B;
  try {
    B = new URL(A);
  } catch {
    return false;
  }
  if (B.username || B.password) {
    return false;
  }
  if (B.hostname.split(".").length < 2) {
    return false;
  }
  return true;
}