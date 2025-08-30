function DI9() {
  let A = M1();
  return L$.map(B => {
    let Q = kR(B);
    if (!Q) {
      return;
    }
    try {
      if (!A.statSync(Q).isFile()) {
        return;
      }
    } catch {
      return;
    }
    return Q;
  }).filter(B => B !== undefined);
}