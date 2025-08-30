function HU5(A, B, Q = DI1()) {
  try {
    let Z = WvB(Q);
    let G = uv.coerce(A);
    let Y = B ? uv.coerce(B) : null;
    if (!Y || G && uv.gt(G, Y, {
      loose: true
    })) {
      return Object.entries(Z).filter(([I]) => !Y || uv.gt(I, Y, {
        loose: true
      })).sort(([I], [W]) => uv.gt(I, W, {
        loose: true
      }) ? -1 : 1).flatMap(([I, W]) => W).filter(Boolean).slice(0, VU5);
    }
  } catch (Z) {
    w1(Z instanceof Error ? Z : new Error("Failed to get release notes"));
    return [];
  }
  return [];
}