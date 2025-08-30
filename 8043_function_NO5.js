function NO5(A) {
  if (!A) {
    return [];
  }
  return A.flatMap(B => {
    switch (B.type) {
      case "addDirectories":
        return B.directories;
      default:
        return [];
    }
  });
}