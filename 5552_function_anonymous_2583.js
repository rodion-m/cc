async () => {
  try {
    return (await nL("output-styles")).map(({
      filePath: Q,
      frontmatter: Z,
      content: G,
      source: Y
    }) => {
      try {
        let W = RQ6(Q).replace(/\.md$/, "");
        let J = Z.name || W;
        let X = Z.description || ro(G, `Custom ${W} output style`);
        return {
          name: J,
          description: X,
          prompt: G.trim(),
          source: Y
        };
      } catch (I) {
        w1(I instanceof Error ? I : new Error(String(I)));
        return null;
      }
    }).filter(Q => Q !== null);
  } catch (A) {
    w1(A instanceof Error ? A : new Error(String(A)));
    return [];
  }
}