function ylB() {
  let A = [];
  let B = $G("projectSettings");
  if (SlB(B)) {
    A.push(".claude/settings.json");
  }
  let Q = $G("localSettings");
  if (SlB(Q)) {
    A.push(".claude/settings.local.json");
  }
  return A;
}