function hT0(A, B, Q, Z, G, Y) {
  let I = typeof A === "string" ? A : A.id;
  let W = MR5(I);
  Z(W);
  G(W.length);
  if (B) {
    let J = typeof A === "string" ? sv(I, Q) : A.metadata;
    if (J.type !== "prompt" || (J.argNames ?? []).length === 0) {
      Y(W, true);
    }
  }
}