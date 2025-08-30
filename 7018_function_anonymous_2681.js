A => {
  let B = $_1(A);
  return new Set(A.filter(Q => Q.type === "assistant" && Array.isArray(Q.message.content) && Q.message.content[0]?.type === "tool_use" && Q.message.content[0]?.id in B && B[Q.message.content[0]?.id] === true).map(Q => Q.message.content[0].id));
}