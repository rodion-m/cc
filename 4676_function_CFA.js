function CFA(A, B) {
  let Q = {
    type: "number"
  };
  if (!A.checks) {
    return Q;
  }
  for (let Z of A.checks) {
    switch (Z.kind) {
      case "int":
        Q.type = "integer";
        tr1(Q, "type", Z.message, B);
        break;
      case "min":
        if (B.target === "jsonSchema7") {
          if (Z.inclusive) {
            o6(Q, "minimum", Z.value, Z.message, B);
          } else {
            o6(Q, "exclusiveMinimum", Z.value, Z.message, B);
          }
        } else {
          if (!Z.inclusive) {
            Q.exclusiveMinimum = true;
          }
          o6(Q, "minimum", Z.value, Z.message, B);
        }
        break;
      case "max":
        if (B.target === "jsonSchema7") {
          if (Z.inclusive) {
            o6(Q, "maximum", Z.value, Z.message, B);
          } else {
            o6(Q, "exclusiveMaximum", Z.value, Z.message, B);
          }
        } else {
          if (!Z.inclusive) {
            Q.exclusiveMaximum = true;
          }
          o6(Q, "maximum", Z.value, Z.message, B);
        }
        break;
      case "multipleOf":
        o6(Q, "multipleOf", Z.value, Z.message, B);
        break;
    }
  }
  return Q;
}