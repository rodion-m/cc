function qS6(A) {
  let B = {
    stdout: A.stdout,
    stderr: A.stderr
  };
  A.stdout = "";
  A.stderr = "";
  return B;
}