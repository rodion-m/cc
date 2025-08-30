function xR5(A) {
  let B = ddB.get(A);
  if (B) {
    return B;
  }
  try {
    let G = M1().readdirSync(A).filter(Y => Y.isDirectory() && !Y.name.startsWith(".")).map(Y => ({
      name: Y.name,
      path: cdB(A, Y.name),
      type: "directory"
    })).slice(0, 100);
    ddB.set(A, G);
    return G;
  } catch (Q) {
    w1(Q instanceof Error ? Q : new Error(String(Q)));
    return [];
  }
}