async function WV5() {
  let A = sW();
  let B = [];
  let Q = 0;
  if (A.length < 1) {
    return {
      memoryFileDetails: [],
      claudeMdTokens: 0
    };
  }
  let Z = await Promise.all(A.map(async G => {
    let Y = await vP([{
      role: "user",
      content: G.content
    }], [], false);
    return {
      file: G,
      tokens: Y || 0
    };
  }));
  for (let {
    file: G,
    tokens: Y
  } of Z) {
    Q += Y;
    B.push({
      path: G.path,
      type: G.type,
      tokens: Y
    });
  }
  return {
    claudeMdTokens: Q,
    memoryFileDetails: B
  };
}