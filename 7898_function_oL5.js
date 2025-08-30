async function oL5() {
  if (o2()) {
    return false;
  }
  let A = await ZD1(false);
  if (!A) {
    return false;
  }
  return Boolean(A.account.has_claude_max) || Boolean(A.account.has_claude_pro);
}