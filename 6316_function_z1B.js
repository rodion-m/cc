function z1B(A) {
  try {
    x1(`BackgroundShell ${A.id} kill requested`);
    A.status = "killed";
    A.shellCommand?.kill();
    return true;
  } catch (B) {
    w1(B instanceof Error ? B : new Error(String(B)));
    return false;
  }
}