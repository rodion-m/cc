function XH0(A) {
  let B = [];
  try {
    for (let G of JH0.parse(A.replaceAll("\"", `"${WH0}`).replaceAll("'", `'${IH0}`).replaceAll(`
`, `
${YH0}
`), Y => `$${Y}`)) {
      if (typeof G === "string") {
        if (B.length > 0 && typeof B[B.length - 1] === "string") {
          if (G === YH0) {
            B.push(null);
          } else {
            B[B.length - 1] += " " + G;
          }
          continue;
        }
      } else if ("op" in G && G.op === "glob") {
        if (B.length > 0 && typeof B[B.length - 1] === "string") {
          B[B.length - 1] += " " + G.pattern;
          continue;
        }
      }
      B.push(G);
    }
    return B.map(G => {
      if (G === null) {
        return null;
      }
      if (typeof G === "string") {
        return G;
      }
      if ("comment" in G) {
        return "#" + G.comment;
      }
      if ("op" in G && G.op === "glob") {
        return G.pattern;
      }
      if ("op" in G) {
        return G.op;
      }
      return null;
    }).filter(G => G !== null).map(G => {
      return G.replaceAll(`${IH0}`, "'").replaceAll(`${WH0}`, "\"").replaceAll(`
${YH0}
`, `
`);
    });
  } catch (Q) {
    return [A];
  }
}