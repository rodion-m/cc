createInstance(A, B, Q, Z) {
    if (Z.isInsideText && A === "ink-box") {
      throw new Error("<Box> can’t be nested inside <Text> component");
    }
    let G = A === "ink-text" && Z.isInsideText ? "ink-virtual-text" : A;
    let Y = rO1(G);
    for (let [I, W] of Object.entries(B)) {
      if (I === "children") {
        continue;
      }
      if (I === "style") {
        UI0(Y, W);
        if (Y.yogaNode) {
          EI0(Y.yogaNode, W);
        }
        continue;
      }
      if (I === "internal_transform") {
        Y.internal_transform = W;
        continue;
      }
      if (I === "internal_static") {
        Y.internal_static = true;
        continue;
      }
      CI0(Y, I, W);
    }
    return Y;
  }