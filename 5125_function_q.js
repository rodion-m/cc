function q_(A) {
  let B = /^---\s*\n([\s\S]*?)---\s*\n?/;
  let Q = A.match(B);
  if (!Q) {
    return {
      frontmatter: {},
      content: A
    };
  }
  let Z = Q[1] || "";
  let G = A.slice(Q[0].length);
  let Y = {};
  let I = Z.split(`
`);
  for (let W of I) {
    let J = W.indexOf(":");
    if (J > 0) {
      let X = W.slice(0, J).trim();
      let F = W.slice(J + 1).trim();
      if (X) {
        let V = F.replace(/^["']|["']$/g, "");
        Y[X] = V;
      }
    }
  }
  return {
    frontmatter: Y,
    content: G
  };
}