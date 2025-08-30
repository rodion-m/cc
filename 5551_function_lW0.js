async function lW0(A) {
  let B = E4();
  let Q = setTimeout(() => B.abort(), 3000);
  try {
    return (M1().existsSync(A) ? await Ly(["--files", "--hidden", "--follow", "--glob", "*.md"], A, B.signal) : []).map(G => {
      try {
        let Y = M1().readFileSync(G, {
          encoding: "utf-8"
        });
        let {
          frontmatter: I,
          content: W
        } = q_(Y);
        return {
          filePath: G,
          frontmatter: I,
          content: W
        };
      } catch (Y) {
        let I = Y instanceof Error ? Y.message : String(Y);
        x1(`Failed to read/parse markdown file:  ${G}: ${I}`);
        w1(Y instanceof Error ? new Error(`Markdown read error: ${Y.message}`) : new Error(`Markdown read error: ${String(Y)}`));
        return null;
      }
    }).filter(G => G !== null);
  } finally {
    clearTimeout(Q);
  }
}