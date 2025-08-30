WAA => {
  Object.defineProperty(WAA, "__esModule", {
    value: true
  });
  WAA.isValidDate = undefined;
  function XmQ(A) {
    return A instanceof Date && !isNaN(A);
  }
  WAA.isValidDate = XmQ;
}