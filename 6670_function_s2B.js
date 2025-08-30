function s2B(A) {
  let B = oZ.join(A, "lib");
  let Q = M1();
  if (Q.existsSync(B)) {
    let Z = Q.readdirSync(B);
    let G = new RegExp("^claude-code-jetbrains-plugin-(\\d+\\.\\d+\\.\\d+(?:-[a-zA-Z0-9.]+)?)\\.jar$");
    for (let Y of Z) {
      let I = Y.name.match(G);
      if (I) {
        return I[1];
      }
    }
  }
  return null;
}