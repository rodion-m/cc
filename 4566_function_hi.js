function hi(A) {
  if (!A) {
    return [];
  }
  return A.flatMap(B => {
    switch (B.type) {
      case "addRules":
        return B.rules;
      default:
        return [];
    }
  });
}