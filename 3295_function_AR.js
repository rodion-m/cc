(A, B, Q = 3) => {
  let Z = 0;
  let G = ax0(50, 250);
  return sx0(Y => {
    let I = Y.loaded;
    let W = Y.lengthComputable ? Y.total : undefined;
    let J = I - Z;
    let X = G(J);
    let F = I <= W;
    Z = I;
    let V = {
      loaded: I,
      total: W,
      progress: W ? I / W : undefined,
      bytes: J,
      rate: X ? X : undefined,
      estimated: X && W && F ? (W - I) / X : undefined,
      event: Y,
      lengthComputable: W != null,
      [B ? "download" : "upload"]: true
    };
    A(V);
  }, Q);
}