prepareUpdate(A, B, Q, Z, G) {
    if (A.internal_static) {
      G.isStaticDirty = true;
    }
    let Y = CT2(Q, Z);
    let I = CT2(Q.style, Z.style);
    if (!Y && !I) {
      return null;
    }
    return {
      props: Y,
      style: I
    };
  }