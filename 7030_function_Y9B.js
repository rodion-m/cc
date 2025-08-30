function Y9B(A) {
  let B = zF(A);
  let Q = fC0(B);
  return B.filter((G, Y) => {
    if (G.type === "assistant" && G.message.content[0]?.type === "tool_use" && Q.has(G.message.content[0].id)) {
      return false;
    }
    return true;
  });
}