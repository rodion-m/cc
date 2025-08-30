class VN extends Error {
  stdout;
  stderr;
  code;
  interrupted;
  constructor(A, B, Q, Z) {
    super("Shell command failed");
    this.stdout = A;
    this.stderr = B;
    this.code = Q;
    this.interrupted = Z;
    this.name = "ShellError";
  }
}