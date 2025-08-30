A => {
  if (A.stdout !== null) {
    A.pipeStdout = ep1.bind(undefined, A, "stdout");
  }
  if (A.stderr !== null) {
    A.pipeStderr = ep1.bind(undefined, A, "stderr");
  }
  if (A.all !== undefined) {
    A.pipeAll = ep1.bind(undefined, A, "all");
  }
}