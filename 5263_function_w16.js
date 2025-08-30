(A, B, Q, Z, G) => {
  if (Q.style.borderStyle) {
    let Y = Q.yogaNode.getComputedWidth();
    let I = Q.yogaNode.getComputedHeight();
    let W = typeof Q.style.borderStyle === "string" ? MT2.default[Q.style.borderStyle] : Q.style.borderStyle;
    let J = Q.style.borderTopColor ?? Q.style.borderColor;
    let X = Q.style.borderBottomColor ?? Q.style.borderColor;
    let F = Q.style.borderLeftColor ?? Q.style.borderColor;
    let V = Q.style.borderRightColor ?? Q.style.borderColor;
    let K = Q.style.borderTopDimColor ?? Q.style.borderDimColor;
    let H = Q.style.borderBottomDimColor ?? Q.style.borderDimColor;
    let z = Q.style.borderLeftDimColor ?? Q.style.borderDimColor;
    let D = Q.style.borderRightDimColor ?? Q.style.borderDimColor;
    let C = Q.style.borderTop !== false;
    let w = Q.style.borderBottom !== false;
    let L = Q.style.borderLeft !== false;
    let N = Q.style.borderRight !== false;
    let T = Y - (L ? 1 : 0) - (N ? 1 : 0);
    let M = C ? eB(J, G)((L ? W.topLeft : "") + W.top.repeat(T) + (N ? W.topRight : "")) : undefined;
    if (C && K) {
      M = o1.dim(M);
    }
    let P = I;
    if (C) {
      P -= 1;
    }
    if (w) {
      P -= 1;
    }
    let _ = `${eB(F, G)(W.left)}
`.repeat(P);
    if (z) {
      _ = o1.dim(_);
    }
    let b = `${eB(V, G)(W.right)}
`.repeat(P);
    if (D) {
      b = o1.dim(b);
    }
    let j = w ? eB(X, G)((L ? W.bottomLeft : "") + W.bottom.repeat(T) + (N ? W.bottomRight : "")) : undefined;
    if (w && H) {
      j = o1.dim(j);
    }
    let l = C ? 1 : 0;
    if (M) {
      Z.write(A, B, M, {
        transformers: []
      });
    }
    if (L) {
      Z.write(A, B + l, _, {
        transformers: []
      });
    }
    if (N) {
      Z.write(A + Y - 1, B + l, b, {
        transformers: []
      });
    }
    if (j) {
      Z.write(A, B + I - 1, j, {
        transformers: []
      });
    }
  }
}