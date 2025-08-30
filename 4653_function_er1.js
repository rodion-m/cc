function er1(A, B, Q) {
  let Z = Q ?? B.dateStrategy;
  if (Array.isArray(Z)) {
    return {
      anyOf: Z.map((G, Y) => er1(A, B, G))
    };
  }
  switch (Z) {
    case "string":
    case "format:date-time":
      return {
        type: "string",
        format: "date-time"
      };
    case "format:date":
      return {
        type: "string",
        format: "date"
      };
    case "integer":
      return GY9(A, B);
  }
}