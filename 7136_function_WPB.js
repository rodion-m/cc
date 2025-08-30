async function WPB() {
  let A = M1();
  let B = YPB(iB(), "session-memory", "config", "template.md");
  if (A.existsSync(B)) {
    try {
      return A.readFileSync(B, {
        encoding: "utf-8"
      });
    } catch (Q) {
      w1(Q instanceof Error ? Q : new Error(`Failed to load custom session memory template: ${Q}`));
    }
  }
  return $X5;
}