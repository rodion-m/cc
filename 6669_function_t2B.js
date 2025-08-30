function t2B(A) {
  let B = [];
  let Q = M1();
  let Z = u_6(A);
  let G = kD0[A.toLowerCase()];
  if (!G) {
    return B;
  }
  for (let Y of Z) {
    if (!Q.existsSync(Y)) {
      continue;
    }
    for (let I of G) {
      let W = new RegExp("^" + I + ".*$");
      let J = Q.readdirSync(Y).filter(X => W.test(X.name) && Q.statSync(oZ.join(Y, X.name)).isDirectory()).map(X => oZ.join(Y, X.name));
      for (let X of J) {
        let F = fZ1.platform() === "linux" ? X : oZ.join(X, "plugins");
        if (Q.existsSync(F)) {
          B.push(F);
        }
      }
    }
  }
  return B.filter((Y, I) => B.indexOf(Y) === I);
}