function* Qg1(A, B) {
  for (let Q of A) {
    let Z = Q.message.content.filter(G => G.type === "tool_use");
    for (let G of Z) {
      yield sA({
        content: [{
          type: "tool_result",
          content: B,
          is_error: true,
          tool_use_id: G.id
        }],
        toolUseResult: B
      });
    }
  }
}