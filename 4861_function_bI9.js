function bI9({
  patternRoot: A,
  pattern: B,
  rootPath: Q
}) {
  let Z = Dh.join(A, B);
  if (A === Q) {
    return Mo1(B);
  } else if (Z.startsWith(`${Q}${MN}`)) {
    let G = Z.slice(Q.length);
    return Mo1(G);
  } else {
    let G = Dh.relative(Q, A);
    if (!G || G.startsWith(`..${MN}`) || G === "..") {
      return null;
    } else {
      let Y = Dh.join(G, B);
      return Mo1(Y);
    }
  }
}