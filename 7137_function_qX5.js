async function qX5() {
  let A = M1();
  let B = YPB(iB(), "session-memory", "config", "prompt.md");
  if (A.existsSync(B)) {
    try {
      return A.readFileSync(B, {
        encoding: "utf-8"
      });
    } catch (Q) {
      w1(Q instanceof Error ? Q : new Error(`Failed to load custom session memory prompt: ${Q}`));
    }
  }
  return wX5();
}