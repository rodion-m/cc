(A = false) => {
  let B = [];
  let Q = new Set();
  let Z = D9();
  let G = A || Z.hasClaudeMdExternalIncludesApproved || false;
  let Y = Au("Managed");
  B.push(...Qd(Y, "Managed", Q, G));
  let I = Au("User");
  B.push(...Qd(I, "User", Q, true));
  let W = [];
  let J = KQ();
  while (J !== HPB(J).root) {
    W.push(J);
    J = fN0(J);
  }
  for (let X of W.reverse()) {
    let F = Fb1(X, "CLAUDE.md");
    B.push(...Qd(F, "Project", Q, G));
    let V = Fb1(X, ".claude", "CLAUDE.md");
    B.push(...Qd(V, "Project", Q, G));
    let K = Fb1(X, "CLAUDE.local.md");
    B.push(...Qd(K, "Local", Q, G));
  }
  return B;
}