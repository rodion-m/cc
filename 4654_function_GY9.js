(A, B) => {
  let Q = {
    type: "integer",
    format: "unix-time"
  };
  if (B.target === "openApi3") {
    return Q;
  }
  for (let Z of A.checks) {
    switch (Z.kind) {
      case "min":
        o6(Q, "minimum", Z.value, Z.message, B);
        break;
      case "max":
        o6(Q, "maximum", Z.value, Z.message, B);
        break;
    }
  }
  return Q;
}