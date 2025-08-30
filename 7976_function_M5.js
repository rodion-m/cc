function _M5(A) {
  let B = new Set();
  for (let Q of A) {
    if (Q?.type === "user") {
      let G = Q.message.content;
      if (Array.isArray(G)) {
        for (let Y of G) {
          if (Y.type === "tool_result" && Y.tool_use_id) {
            B.add(Y.tool_use_id);
          }
        }
      }
    }
  }
  return A.filter(Q => {
    if (Q?.type === "assistant") {
      let G = Q.message.content;
      if (Array.isArray(G)) {
        return !G.some(I => I.type === "tool_use" && I.id && !B.has(I.id));
      }
    }
    return true;
  });
}