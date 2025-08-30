function wQB(A, B) {
  return {
    uuid: "UUID",
    requestId: "REQUEST_ID",
    timestamp: A.timestamp,
    message: {
      ...A.message,
      content: A.message.content.map(Q => {
        switch (Q.type) {
          case "text":
            return {
              ...Q,
              text: B(Q.text),
              citations: Q.citations || []
            };
          case "tool_use":
            return {
              ...Q,
              input: ek1(Q.input, B)
            };
          default:
            return Q;
        }
      }).filter(Boolean)
    },
    type: "assistant"
  };
}