function klB() {
  let A = [];
  let B = bi("projectSettings");
  if (jlB(B)) {
    A.push(".claude/settings.json");
  }
  let Q = bi("localSettings");
  if (jlB(Q)) {
    A.push(".claude/settings.local.json");
  }
  return A;
}