function FO0(A = DI1()) {
  try {
    let B = WvB(A);
    return Object.keys(B).sort((Z, G) => uv.gt(Z, G, {
      loose: true
    }) ? 1 : -1).map(Z => {
      let G = B[Z];
      if (!G || G.length === 0) {
        return null;
      }
      let Y = G.filter(Boolean);
      if (Y.length === 0) {
        return null;
      }
      return [Z, Y];
    }).filter(Z => Z !== null);
  } catch (B) {
    w1(B instanceof Error ? B : new Error("Failed to get release notes"));
    return [];
  }
}