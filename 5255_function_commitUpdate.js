commitUpdate(A, B) {
    let {
      props: Q,
      style: Z
    } = B;
    if (Q) {
      for (let [G, Y] of Object.entries(Q)) {
        if (G === "style") {
          UI0(A, Y);
          continue;
        }
        if (G === "internal_transform") {
          A.internal_transform = Y;
          continue;
        }
        if (G === "internal_static") {
          A.internal_static = true;
          continue;
        }
        CI0(A, G, Y);
      }
    }
    if (Z && A.yogaNode) {
      EI0(A.yogaNode, Z);
    }
  }