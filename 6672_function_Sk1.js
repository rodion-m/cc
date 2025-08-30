function Sk1(A) {
  let B = M1();
  if (B.existsSync(A)) {
    B.readdirSync(A).forEach(Q => {
      let Z = oZ.join(A, Q.name);
      if (B.statSync(Z).isDirectory()) {
        Sk1(Z);
      } else {
        B.unlinkSync(Z);
      }
    });
    g_6(A);
  }
}