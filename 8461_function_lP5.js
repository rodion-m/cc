function lP5(A) {
  let B = A.trim();
  let Q = [/github\.com[:/]([^/]+\/[^/.]+?)(\.git)?$/, /github\.com[:/]([^/]+\/[^/.]+)$/];
  for (let Z of Q) {
    let G = B.match(Z);
    if (G && G[1]) {
      x1(`Parsed repository: ${G[1]} from ${B}`);
      return G[1];
    }
  }
  if (!B.includes("://") && !B.includes("@") && B.includes("/")) {
    let Z = B.split("/");
    if (Z.length === 2 && Z[0] && Z[1]) {
      let G = Z[1].replace(/\.git$/, "");
      return `${Z[0]}/${G}`;
    }
  }
  x1(`Could not parse repository from: ${B}`);
  return null;
}