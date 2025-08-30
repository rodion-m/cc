function UgB() {
  let A = [];
  let B = ["userSettings", "projectSettings", "localSettings"];
  for (let Q of B) {
    let Z = $G(Q);
    if (!Z?.hooks) {
      continue;
    }
    for (let [G, Y] of Object.entries(Z.hooks)) {
      for (let I of Y) {
        for (let W of I.hooks) {
          A.push({
            event: G,
            config: W,
            matcher: I.matcher,
            source: Q
          });
        }
      }
    }
  }
  return A;
}