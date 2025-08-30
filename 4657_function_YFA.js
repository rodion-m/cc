function YFA(A) {
  return {
    type: "string",
    enum: Array.from(A.values)
  };
}