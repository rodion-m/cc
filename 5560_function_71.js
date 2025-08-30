A => {
  if (A instanceof Error) {
    return A;
  }
  if (typeof A === "object" && A !== null) {
    try {
      if (Object.prototype.toString.call(A) === "[object Error]") {
        let B = new Error(A.message, A.cause ? {
          cause: A.cause
        } : {});
        if (A.stack) {
          B.stack = A.stack;
        }
        if (A.cause && !B.cause) {
          B.cause = A.cause;
        }
        if (A.name) {
          B.name = A.name;
        }
        return B;
      }
    } catch {}
    try {
      return new Error(JSON.stringify(A));
    } catch {}
  }
  return new Error(A);
}