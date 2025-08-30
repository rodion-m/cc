function nN5(A) {
  let B = A.trim();
  if (!B) {
    return "";
  }
  if (B.startsWith("- ")) {
    return B;
  }
  if (B.startsWith("-")) {
    return `- ${B.slice(1).trim()}`;
  }
  return `- ${B}`;
}