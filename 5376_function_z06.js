(A = {}) => {
  if (A instanceof K06) {
    return {
      stdout: A,
      stdin: process.stdin
    };
  }
  return A;
}