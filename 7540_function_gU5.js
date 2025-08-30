function gU5(A) {
  let B = Zd();
  let Q = sW();
  let Z = Gd();
  if (Q.length === 0 && B.length === 0 && !Z) {
    return null;
  }
  let G = [];
  B.forEach(Y => {
    let I = SK(Y.path);
    G.push({
      label: `Large ${I} will impact performance (${lZ(Y.content.length)} chars > ${lZ(GS)})`,
      type: "error"
    });
  });
  if (Z && Z.content.length > u11) {
    G.push({
      label: `CLAUDE.md entries marked as IMPORTANT exceed ${lZ(u11)} characters (${lZ(Z.content.length)} chars)`,
      type: "error"
    });
  }
  return {
    title: "Memory",
    command: "/memory",
    items: G,
    content: ew.createElement(KvB, {
      context: A
    })
  };
}