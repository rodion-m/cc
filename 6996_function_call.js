async *call({
    plan: A
  }, B) {
    let Q = B.agentId !== i2();
    yield {
      type: "result",
      data: {
        plan: A,
        isAgent: Q
      }
    };
  }