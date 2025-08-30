function UL5(A) {
  let B = new Map();
  A.forEach(Q => {
    if (dr1(Q)) {
      let Z = yy(Q.name);
      if (Z?.serverName) {
        let G = B.get(Z.serverName) || [];
        G.push(Q);
        B.set(Z.serverName, G);
      }
    }
  });
  return Array.from(B.entries()).map(([Q, Z]) => ({
    serverName: Q,
    tools: Z
  })).sort((Q, Z) => Q.serverName.localeCompare(Z.serverName));
}