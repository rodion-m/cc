function QuB({
  content: A,
  verbose: B
}) {
  let Q = T4(A, "bash-stdout") ?? "";
  let Z = T4(A, "bash-stderr") ?? "";
  return oR0.createElement(tu, {
    content: {
      stdout: Q,
      stderr: Z
    },
    verbose: !!B
  });
}