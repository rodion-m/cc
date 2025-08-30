function quB(A, B, Q, Z, G, Y) {
  let I = B.replace(/\n/g, "\\n");
  let J = Q.length === 1 && Q[0] === "*" ? "" : `
tools: ${Q.join(", ")}`;
  let X = Y ? `
model: ${Y}` : "";
  let F = G ? `
color: ${G}` : "";
  return `---
name: ${A}
description: ${I}${J}${X}${F}
---

${Z}
`;
}