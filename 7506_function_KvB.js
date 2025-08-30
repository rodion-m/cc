function KvB({
  context: A
} = {}) {
  let B = sW();
  let Q = [];
  if (A?.readFileState) {
    jx(A.readFileState).forEach(Y => {
      let I = A.readFileState.get(Y);
      if (I && Y.endsWith("/CLAUDE.md") && !B.some(W => W.path === Y)) {
        Q.push({
          path: Y,
          content: I.content,
          type: "Project",
          isNested: true
        });
      }
    });
  }
  let Z = [...B, ...Q];
  if (Z.length === 0) {
    return null;
  }
  let G = new Map();
  return tw.createElement(k, {
    flexDirection: "column"
  }, Z.map((Y, I) => {
    let W = SK(Y.path);
    let J = Y.isNested ? "nested: " : `${PPB(Y.type)}: `;
    let X = Y.parent ? (G.get(Y.parent) ?? 0) + 1 : 0;
    G.set(Y.path, X);
    if (X === 0) {
      return tw.createElement(O, {
        key: I
      }, tw.createElement(O, {
        color: "secondaryText"
      }, " L "), `${J}${W}`);
    } else {
      let F = "  ".repeat(X - 1);
      return tw.createElement(O, {
        key: I
      }, " ".repeat(J.length + 2), F, tw.createElement(O, {
        color: "secondaryText"
      }, " L "), W);
    }
  }));
}