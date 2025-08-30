function zO0() {
  let A = [];
  let B = Zu();
  for (let [Q, Z] of Object.entries(B)) {
    try {
      let G = Gu(Z);
      if (!G) {
        continue;
      }
      let {
        filtered: Y,
        hadAlias: I
      } = Co(G);
      if (I) {
        Uo(Z, Y);
        A.push(`Removed old claude alias from ${Z}`);
        x1(`Cleaned up claude alias from ${Q} config`);
      }
    } catch (G) {
      w1(G instanceof Error ? G : new Error(String(G)));
      A.push(`Failed to clean up ${Z}: ${G}`);
    }
  }
  return A;
}