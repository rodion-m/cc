async shouldRetry(A) {
    let B = A.headers.get("x-should-retry");
    if (B === "true") {
      return true;
    }
    if (B === "false") {
      return false;
    }
    if (A.status === 408) {
      return true;
    }
    if (A.status === 409) {
      return true;
    }
    if (A.status === 429) {
      return true;
    }
    if (A.status >= 500) {
      return true;
    }
    return false;
  }