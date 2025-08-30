function sr2(A) {
  try {
    M1().accessSync(A, XN6.X_OK);
    return true;
  } catch (B) {
    try {
      or2(`${A} --version`, {
        timeout: 1000,
        stdio: "ignore"
      });
      return true;
    } catch {
      return false;
    }
  }
}