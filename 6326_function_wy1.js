function wy1(A) {
  let Q = ZN().get(A);
  if (Q && Q.status === "running") {
    x1(`Killing shell ${A} (command: ${Q.command})`);
    z1B(Q);
    if (Q.cleanupTimeoutId) {
      clearTimeout(Q.cleanupTimeoutId);
    }
    let Z = setTimeout(() => {
      let G = ZN().get(A);
      if (G) {
        D1B(G);
        Pt0(A);
        Ey1(Xp());
      }
    }, 1800000);
    Q.cleanupTimeoutId = Z;
    Ey1(Xp());
    return true;
  }
  return false;
}