function hN0() {
  for (let A of sW(true)) {
    if (A.type !== "User" && A.parent && !zPB(A.path)) {
      return true;
    }
  }
  return false;
}