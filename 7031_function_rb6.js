function rb6(A) {
  if (A.type !== "user") {
    return false;
  }
  return A.message.content !== undefined && typeof A.message.content === "string";
}