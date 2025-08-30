function yM5(A) {
  if (A instanceof VN) {
    return [A.interrupted ? aU : "", A.stderr, A.stdout];
  }
  let B = [A.message];
  if ("stderr" in A && typeof A.stderr === "string") {
    B.push(A.stderr);
  }
  if ("stdout" in A && typeof A.stdout === "string") {
    B.push(A.stdout);
  }
  return B;
}