A => {
  let B = typeof A;
  if (B === "string") {
    return A;
  }
  if (B === "number") {
    return String(A);
  }
  if (B === "object" && A !== null && !(A instanceof ubQ) && "stdout" in A) {
    let Q = typeof A.stdout;
    if (Q === "string") {
      return A.stdout;
    }
    if (gbQ.isBuffer(A.stdout)) {
      return A.stdout.toString();
    }
    throw new TypeError(`Unexpected "${Q}" stdout in template expression`);
  }
  throw new TypeError(`Unexpected "${B}" in template expression`);
}