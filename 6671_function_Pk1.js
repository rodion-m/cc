function Pk1(A, B) {
  let Q = M1();
  if (!Q.existsSync(B)) {
    Q.mkdirSync(B);
  }
  let Z = Q.readdirSync(A);
  for (let G of Z) {
    let Y = oZ.join(A, G.name);
    let I = oZ.join(B, G.name);
    if (Q.statSync(Y).isDirectory()) {
      Pk1(Y, I);
    } else {
      Q.copyFileSync(Y, I);
    }
  }
}