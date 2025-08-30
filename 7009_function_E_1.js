function E_1(A) {
  if (A.type === "progress" || A.type === "attachment" || A.type === "system") {
    return true;
  }
  if (typeof A.message.content === "string") {
    return A.message.content.trim().length > 0;
  }
  if (A.message.content.length === 0) {
    return false;
  }
  if (A.message.content.length > 1) {
    return true;
  }
  if (A.message.content[0].type !== "text") {
    return true;
  }
  return A.message.content[0].text.trim().length > 0 && A.message.content[0].text !== XH && A.message.content[0].text !== aU;
}