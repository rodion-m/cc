function Mz0({
  file_path: A,
  edits: B
}) {
  if (B.length === 0) {
    return {
      file_path: A,
      edits: B
    };
  }
  try {
    let Q = P7(A);
    if (!M1().existsSync(Q)) {
      return {
        file_path: A,
        edits: B
      };
    }
    let Z = jo1(Q);
    return {
      file_path: A,
      edits: B.map(({
        old_string: G,
        new_string: Y,
        replace_all: I
      }) => {
        if (Z.includes(G)) {
          return {
            old_string: G,
            new_string: Y,
            replace_all: I
          };
        }
        let {
          result: W,
          appliedReplacements: J
        } = dj6(G);
        if (Z.includes(W)) {
          let X = Y;
          for (let {
            from: F,
            to: V
          } of J) {
            X = X.replaceAll(F, V);
          }
          return {
            old_string: W,
            new_string: X,
            replace_all: I
          };
        }
        return {
          old_string: G,
          new_string: Y,
          replace_all: I
        };
      })
    };
  } catch (Q) {
    w1(Q);
  }
  return {
    file_path: A,
    edits: B
  };
}