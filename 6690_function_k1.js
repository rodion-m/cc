function _k1() {
  try {
    return i_6().flatMap(Q => {
      try {
        return M1().readdirSync(Q).filter(Z => Z.name.endsWith(".lock")).map(Z => {
          let G = hZ1(Q, Z.name);
          return {
            path: G,
            mtime: M1().statSync(G).mtime
          };
        });
      } catch (Z) {
        w1(Z);
        return [];
      }
    }).sort((Q, Z) => Z.mtime.getTime() - Q.mtime.getTime()).map(Q => Q.path);
  } catch (A) {
    w1(A);
    return [];
  }
}