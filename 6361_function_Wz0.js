function Wz0(A, B, Q) {
  let Z = A.command.trim();
  return Array.from(B.entries()).filter(([G]) => {
    let Y = hS6(G);
    switch (Y.type) {
      case "exact":
        return Y.command === Z;
      case "prefix":
        switch (Q) {
          case "exact":
            return Y.prefix === Z;
          case "prefix":
            return Z.startsWith(Y.prefix);
        }
    }
  }).map(([, G]) => G);
}