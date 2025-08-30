function AO5(A) {
  if (A.type !== "user") {
    return false;
  }
  if (Array.isArray(A.message.content) && A.message.content[0]?.type === "tool_result") {
    return false;
  }
  if (C_1(A)) {
    return false;
  }
  if (A.isMeta) {
    return false;
  }
  if (typeof A.message.content === "string") {
    let B = A.message.content;
    if (B.indexOf("<local-command-stdout>") !== -1 || B.indexOf("<local-command-stderr>") !== -1 || B.indexOf("<bash-stdout>") !== -1 || B.indexOf("<bash-stderr>") !== -1) {
      return false;
    }
  }
  return true;
}