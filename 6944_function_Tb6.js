function Tb6(A) {
  if (uQB(A)) {
    return false;
  }
  if (A.message?.includes("\"type\":\"overloaded_error\"")) {
    return true;
  }
  if (mQB(A)) {
    return true;
  }
  let B = A.headers?.get("x-should-retry");
  if (B === "true" && !o2()) {
    return true;
  }
  if (B === "false") {
    return false;
  }
  if (A instanceof Jw) {
    return true;
  }
  if (!A.status) {
    return false;
  }
  if (A.status === 408) {
    return true;
  }
  if (A.status === 409) {
    return true;
  }
  if (A.status === 429) {
    return !o2();
  }
  if (A.status === 401) {
    zN2();
    return true;
  }
  if (A.status && A.status >= 500) {
    return true;
  }
  return false;
}