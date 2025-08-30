function iS6(A) {
  return new RegExp(`^${A}(?:\\s|$)[^<>()$\`|{}&;\\n\\r]*$`);
}