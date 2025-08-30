function qN5(A) {
  if (typeof A.message.content === "string") {
    return A.message.content;
  }
  return A.message.content.map(B => B.type === "text" ? B.text : "").join("");
}