function db6(A) {
  return A.type === "assistant" && A.message.content.some(B => B.type === "tool_use");
}