function mlB(A, B, Q, Z) {
  let G = {
    messages: 0,
    errors: 0
  };
  if (!Z.existsSync(A)) {
    return G;
  }
  let I = Z.readdirSync(A).filter(W => W.isFile() && W.name.endsWith(Q));
  for (let W of I) {
    try {
      let J = $A1(A, W.name);
      if (Z.statSync(J).mtime < B) {
        Z.unlinkSync(J);
        G.messages++;
      }
    } catch {
      G.errors++;
    }
  }
  try {
    if (Z.isDirEmptySync(A)) {
      Z.rmdirSync(A);
    }
  } catch {
    G.errors++;
  }
  return G;
}