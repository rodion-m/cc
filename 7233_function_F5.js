function _F5(A) {
  if (!A.content) {
    return 0;
  }
  if (typeof A.content === "string") {
    return f3(A.content);
  }
  return A.content.reduce((B, Q) => {
    if (Q.type === "text") {
      return B + f3(Q.text);
    } else if (Q.type === "image") {
      return B + yF5;
    }
    return B;
  }, 0);
}