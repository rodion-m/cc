function kb6(A, B = false) {
  if (B) {
    if (typeof A.message.content === "string") {
      return {
        role: "assistant",
        content: [{
          type: "text",
          text: A.message.content,
          ...(Vm() ? {
            cache_control: {
              type: "ephemeral"
            }
          } : {})
        }]
      };
    } else {
      return {
        role: "assistant",
        content: A.message.content.map((Q, Z) => ({
          ...Q,
          ...(Z === A.message.content.length - 1 && Q.type !== "thinking" && Q.type !== "redacted_thinking" ? Vm() ? {
            cache_control: {
              type: "ephemeral"
            }
          } : {} : {})
        }))
      };
    }
  }
  return {
    role: "assistant",
    content: A.message.content
  };
}