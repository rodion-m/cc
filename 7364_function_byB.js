function byB(A) {
  if (!M1().existsSync(A)) {
    return "";
  }
  return M1().readFileSync(A, {
    encoding: "utf-8"
  });
}