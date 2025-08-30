function d31() {
  let A = MK1.validate(process.env.BASH_MAX_OUTPUT_LENGTH);
  if (A.status === "capped") {
    x1(`BASH_MAX_OUTPUT_LENGTH ${A.message}`);
  }
  return A.effective;
}