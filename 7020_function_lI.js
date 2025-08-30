function lI(A) {
  let B = lb6(A);
  let Q = [];
  B.filter(Z => {
    if (Z.type === "progress" || Z.type === "system" || mb6(Z)) {
      return false;
    }
    return true;
  }).forEach(Z => {
    switch (Z.type) {
      case "user":
        {
          let G = EJ(Q);
          if (G?.type === "user") {
            Q[Q.indexOf(G)] = nb6(G, Z);
            return;
          }
          Q.push(Z);
          return;
        }
      case "assistant":
        {
          let G = EJ(Q);
          if (G?.type === "assistant" && G.message.id === Z.message.id) {
            Q[Q.indexOf(G)] = ib6(G, Z);
            return;
          }
          Q.push(Z);
          return;
        }
      case "attachment":
        {
          let G = ob6(Z.attachment);
          let Y = EJ(Q);
          if (Y?.type === "user") {
            Q[Q.indexOf(Y)] = G.reduce((I, W) => pb6(I, W), Y);
            return;
          }
          Q.push(...G);
          return;
        }
    }
  });
  return Q;
}