function Qd(A, B, Q, Z, G = 0, Y) {
  if (Q.has(A) || G >= kX5) {
    return [];
  }
  let I = DPB(A, B);
  if (!I || !I.content.trim()) {
    return [];
  }
  if (Y) {
    I.parent = Y;
  }
  Q.add(A);
  let W = [];
  W.push(I);
  let J = yX5(I.content, A);
  for (let X of J) {
    if (!zPB(X) && !Z) {
      continue;
    }
    let V = Qd(X, B, Q, Z, G + 1, A);
    W.push(...V);
  }
  return W;
}