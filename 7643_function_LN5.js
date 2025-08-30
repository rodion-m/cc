function LN5(A, B) {
  for (let Q of Object.values($N5)) {
    let Z = Q[B];
    for (let {
      pattern: G,
      needsWordBoundary: Y
    } of Z) {
      if ((Y ? new RegExp(`\\b${G}\\b`) : new RegExp(G)).test(A)) {
        return true;
      }
    }
  }
  return false;
}