async function ymB(A) {
  try {
    let B = M1();
    let Q = FA1(A, ".gitattributes");
    if (B.existsSync(Q)) {
      return B.readFileSync(Q, {
        encoding: "utf8"
      }).split(`
`).filter(G => G.includes("filter=lfs")).map(G => G.split(" ")[0]?.trim() || "").filter(G => G.length > 0);
    }
  } catch (B) {}
  return [];
}