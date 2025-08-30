function TP5(A) {
  let B = M1();
  try {
    B.statSync(A);
  } catch {
    return [];
  }
  return B.readdirSync(A).filter(Z => Z.isFile() && Z.name.endsWith(".jsonl")).map(Z => plB(A, Z.name)).sort((Z, G) => {
    let Y = B.statSync(Z);
    return B.statSync(G).mtime.getTime() - Y.mtime.getTime();
  });
}