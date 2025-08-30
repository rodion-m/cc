function KO0(A) {
  let B = y01();
  let Q = M1();
  [B.versions, B.staging, B.locks].forEach(I => {
    if (!Q.existsSync(I)) {
      Q.mkdirSync(I);
    }
  });
  let G = $S(B.executable);
  if (!Q.existsSync(G)) {
    Q.mkdirSync(G);
  }
  let Y = MH(B.versions, A);
  if (!Q.existsSync(Y)) {
    Q.writeFileSync(Y, "", {
      flush: true,
      encoding: "utf8"
    });
  }
  return {
    stagingPath: MH(B.staging, A),
    installPath: Y
  };
}