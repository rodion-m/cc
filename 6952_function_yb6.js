function yb6(A, B = false) {
  if (B) {
    if (typeof A.message.content === "string") {
      return {
        role: "user",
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
        role: "user",
        content: A.message.content.map((Q, Z) => ({
          ...Q,
          ...(Z === A.message.content.length - 1 ? Vm() ? {
            cache_control: {
              type: "ephemeral"
            }
          } : {} : {})
        }))
      };
    }
  }
  return {
    role: "user",
    content: A.message.content
  };
}