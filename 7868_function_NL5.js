async function NL5(A, B, Q, Z) {
  let G = [];
  let Y = M1();
  function I(W, J = []) {
    try {
      let X = Y.readdirSync(W);
      for (let F of X) {
        let V = $L5(W, F.name);
        if (F.isDirectory()) {
          I(V, [...J, F.name]);
        } else if (F.isFile() && F.name.endsWith(".md")) {
          let K = LL5(V, B, J, Q, Z);
          if (K) {
            G.push(K);
          }
        }
      }
    } catch (X) {
      zA(`Failed to scan commands directory ${W}: ${X}`);
    }
  }
  I(A);
  return G;
}