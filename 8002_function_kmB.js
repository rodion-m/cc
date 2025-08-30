async function kmB(A) {
  try {
    let B = M1();
    let Q = FA1(A, ".gitignore");
    if (B.existsSync(Q)) {
      return B.readFileSync(Q, {
        encoding: "utf8"
      }).split(`
`).map(G => G.trim()).filter(G => G.length > 0 && !G.startsWith("#"));
    }
  } catch (B) {}
  return [];
}