function SlB(A) {
  if (A === null || A.disableAllHooks) {
    return false;
  }
  if (A.statusLine) {
    return true;
  }
  if (!A.hooks) {
    return false;
  }
  for (let B of Object.values(A.hooks)) {
    if (B.length > 0) {
      return true;
    }
  }
  return false;
}