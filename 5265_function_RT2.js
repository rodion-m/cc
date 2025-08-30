(A, B, {
  offsetX: Q = 0,
  offsetY: Z = 0,
  transformers: G = [],
  skipStaticElements: Y,
  theme: I
}) => {
  if (Y && A.internal_static) {
    return;
  }
  let {
    yogaNode: W
  } = A;
  if (W) {
    if (W.getDisplay() === M_) {
      return;
    }
    let J = Q + W.getComputedLeft();
    let X = Z + W.getComputedTop();
    let F = G;
    if (typeof A.internal_transform === "function") {
      F = [A.internal_transform, ...G];
    }
    if (A.nodeName === "ink-text") {
      let K = sO1(A);
      if (K.length > 0) {
        let H = Oo(K);
        let z = $T2(W);
        if (H > z) {
          let D = A.style.textWrap ?? "wrap";
          K = Ju(K, z, D);
        }
        K = q16(A, K);
        B.write(J, X, K, {
          transformers: F
        });
      }
      return;
    }
    let V = false;
    if (A.nodeName === "ink-box") {
      OT2(J, X, A, B, I);
      let K = A.style.overflowX === "hidden" || A.style.overflow === "hidden";
      let H = A.style.overflowY === "hidden" || A.style.overflow === "hidden";
      if (K || H) {
        let z = K ? J + W.getComputedBorder(vL) : undefined;
        let D = K ? J + W.getComputedWidth() - W.getComputedBorder(bL) : undefined;
        let C = H ? X + W.getComputedBorder(O_) : undefined;
        let w = H ? X + W.getComputedHeight() - W.getComputedBorder(R_) : undefined;
        B.clip({
          x1: z,
          x2: D,
          y1: C,
          y2: w
        });
        V = true;
      }
    }
    if (A.nodeName === "ink-root" || A.nodeName === "ink-box") {
      for (let K of A.childNodes) {
        RT2(K, B, {
          offsetX: J,
          offsetY: X,
          transformers: F,
          skipStaticElements: Y,
          theme: I
        });
      }
      if (V) {
        B.unclip();
      }
    }
  }
}