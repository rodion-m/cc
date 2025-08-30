aDA => {
  Object.defineProperty(aDA, "__esModule", {
    value: true
  });
  aDA.splitStream = yK9;
  async function yK9(A) {
    if (typeof A.stream === "function") {
      A = A.stream();
    }
    return A.tee();
  }
}