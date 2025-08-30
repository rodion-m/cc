(A = lT2.stderr) => {
  if (!A.isTTY) {
    return;
  }
  LR1 = false;
  A.write("[?25h");
}