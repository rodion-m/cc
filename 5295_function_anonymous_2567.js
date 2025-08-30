(A = lT2.stderr) => {
  if (!A.isTTY) {
    return;
  }
  cT2();
  LR1 = true;
  A.write("[?25l");
}