function mI9(A, B) {
  return {
    name: `${A.name}-with-${B.name}-fallback`,
    read() {
      let Q = A.read();
      if (Q !== null && Q !== undefined) {
        return Q;
      }
      return B.read() || {};
    },
    update(Q) {
      let Z = A.read();
      let G = A.update(Q);
      if (G.success) {
        if (Z === null) {
          B.delete();
        }
        return G;
      }
      let Y = B.update(Q);
      if (Y.success) {
        return {
          success: true,
          warning: Y.warning
        };
      }
      return {
        success: false
      };
    },
    delete() {
      let Q = A.delete();
      let Z = B.delete();
      return Q || Z;
    }
  };
}