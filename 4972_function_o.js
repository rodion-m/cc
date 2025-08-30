function o$(A) {
  if (A.includes("claude-opus-4-1")) {
    return "claude-opus-4-1";
  }
  if (A.includes("claude-opus-4")) {
    return "claude-opus-4";
  }
  let B = A.match(/(claude-(\d+-\d+-)?\w+)/);
  if (B && B[1]) {
    return B[1];
  }
  return A;
}