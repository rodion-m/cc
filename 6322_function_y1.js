function $y1(A) {
  let Q = ZN().get(A);
  if (!Q) {
    return {
      shellId: A,
      command: "",
      status: "failed",
      exitCode: null,
      stdout: "",
      stderr: "Shell not found"
    };
  }
  let Z = Q.result ? Q.result.code : null;
  let {
    stdout: G,
    stderr: Y
  } = qS6(Q);
  return {
    shellId: A,
    command: Q.command,
    status: Q.status,
    exitCode: Z,
    stdout: G.trimEnd(),
    stderr: Y.trimEnd()
  };
}