function Oo1(A) {
  if (A.endsWith("/.claude/settings.json") || A.endsWith("/.claude/settings.local.json")) {
    return true;
  }
  return _I9().some(B => B === A);
}