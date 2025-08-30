function qpB(A) {
  try {
    let B = new URL(A);
    let Q = B.pathname.match(/\/session\/([a-f0-9-]+)$/i);
    if (Q) {
      let Z = Q[1];
      if (pF(Z)) {
        let G = B.href.replace(/\/session\/[a-f0-9-]+$/i, "");
        return {
          sessionId: Z,
          ingressUrl: G,
          isUrl: true
        };
      }
    }
  } catch {
    if (pF(A)) {
      return {
        sessionId: A,
        ingressUrl: YS5(),
        isUrl: false
      };
    }
  }
  return null;
}