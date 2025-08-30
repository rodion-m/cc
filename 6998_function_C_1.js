function C_1(A) {
  return A.type !== "progress" && A.type !== "attachment" && A.type !== "system" && Array.isArray(A.message.content) && A.message.content[0]?.type === "text" && IC0.has(A.message.content[0].text);
}