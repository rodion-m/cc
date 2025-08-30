function Ff6() {
  let A = Zu();
  for (let [, B] of Object.entries(A)) {
    try {
      let Q = Gu(B);
      if (!Q) {
        continue;
      }
      let {
        filtered: Z,
        hadAlias: G
      } = Co(Q);
      if (G) {
        Uo(B, Z);
        x1(`Removed claude alias from ${B}`);
      }
    } catch (Q) {
      zA(`Failed to remove alias from ${B}: ${Q}`);
    }
  }
}