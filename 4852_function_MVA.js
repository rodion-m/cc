function MVA(A) {
  return A.filter(B => {
    if (B.type === "progress") {
      return false;
    }
    if (B.type === "attachment" && DVA() !== "ant") {
      return false;
    }
    return true;
  });
}