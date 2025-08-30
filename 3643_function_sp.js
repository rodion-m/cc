async function sp(A) {
  try {
    let {
      cmd: B
    } = Ws1.findActualExecutable(A, []);
    try {
      M1().accessSync(B, u6A.F_OK | u6A.X_OK);
      return true;
    } catch {
      return false;
    }
  } catch {
    return false;
  }
}