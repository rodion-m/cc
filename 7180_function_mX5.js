function mX5(A, B, Q) {
  let Z = [];
  let G = M1();
  function Y(I, W = []) {
    try {
      let J = G.readdirSync(I);
      for (let X of J) {
        let F = gX5(I, X.name);
        if (X.isDirectory()) {
          Y(F, [...W, X.name]);
        } else if (X.isFile() && X.name.endsWith(".md")) {
          let V = dX5(F, B, W, Q);
          if (V) {
            Z.push(V);
          }
        }
      }
    } catch (J) {
      zA(`Failed to scan agents directory ${I}: ${J}`);
    }
  }
  Y(A);
  return Z;
}