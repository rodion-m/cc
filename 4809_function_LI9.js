function LI9() {
  let A = {};
  let B = [];
  let Q = new Set();
  let Z = new Set();
  for (let Y of L$) {
    let I = kR(Y);
    if (!I) {
      continue;
    }
    let W = A91(I);
    if (Z.has(W)) {
      continue;
    }
    Z.add(W);
    let {
      settings: J,
      errors: X
    } = XVA(I, Y);
    for (let F of X) {
      let V = `${F.file}:${F.path}:${F.message}`;
      if (!Q.has(V)) {
        Q.add(V);
        B.push(F);
      }
    }
    if (J) {
      A = eJ1(A, J, (F, V) => {
        if (Array.isArray(F) && Array.isArray(V)) {
          return NI9(F, V);
        }
        return;
      });
    }
  }
  let G = ["user", "project", "local"];
  B.push(...G.flatMap(Y => sG(Y).errors));
  return {
    settings: A,
    errors: B
  };
}