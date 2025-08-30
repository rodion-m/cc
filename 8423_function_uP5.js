function uP5(A) {
  if (!A) {
    return false;
  }
  if (A.type === "assistant") {
    let B = EJ(A.message.content);
    return B?.type === "text" || B?.type === "thinking" || B?.type === "redacted_thinking";
  }
  if (A.type === "user") {
    let B = A.message.content;
    if (!Array.isArray(B) || B.length === 0) {
      return false;
    }
    return B.every(Q => "type" in Q && Q.type === "tool_result");
  }
  return false;
}