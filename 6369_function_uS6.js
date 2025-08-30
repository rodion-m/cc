function uS6(A) {
  let B = A.trim();
  if (/^(([0-9]+|\$|,|\/[^/]+\/)(,([0-9]+|\$|,|\/[^/]+\/))*\s*)?[rR]\s/.test(B)) {
    return true;
  }
  return false;
}