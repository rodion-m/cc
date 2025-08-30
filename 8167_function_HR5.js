function HR5(A, B = {}) {
  return A.split(KR5).map(Q => {
    let Z = Q.trim().split(VR5).filter(Y => Y && !!Y.trim());
    let G = [];
    for (let Y = 0, I = Z.length; Y < I; Y += 1) {
      let W = Z[Y];
      let J = false;
      let X = -1;
      while (!J && ++X < LdB) {
        let F = jT0[X];
        let V = F.isMultiMatch(W);
        if (V) {
          G.push(new F(V, B));
          J = true;
        }
      }
      if (J) {
        continue;
      }
      X = -1;
      while (++X < LdB) {
        let F = jT0[X];
        let V = F.isSingleMatch(W);
        if (V) {
          G.push(new F(V, B));
          break;
        }
      }
    }
    return G;
  });
}