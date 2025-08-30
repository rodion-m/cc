function WFA(A, B) {
  let Q = typeof A.value;
  if (Q !== "bigint" && Q !== "number" && Q !== "boolean" && Q !== "string") {
    return {
      type: Array.isArray(A.value) ? "array" : "object"
    };
  }
  if (B.target === "openApi3") {
    return {
      type: Q === "bigint" ? "integer" : Q,
      enum: [A.value]
    };
  }
  return {
    type: Q === "bigint" ? "integer" : Q,
    const: A.value
  };
}