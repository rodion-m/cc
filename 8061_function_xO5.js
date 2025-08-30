function xO5(A) {
  let B = A.tool;
  if ("getPath" in B && typeof B.getPath === "function") {
    try {
      return B.getPath(A.input);
    } catch {
      return null;
    }
  }
  return null;
}