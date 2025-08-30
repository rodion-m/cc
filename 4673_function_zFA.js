function zFA(A, B) {
  if (B.target === "openApi3") {
    return HFA(A, B);
  }
  let Q = A.options instanceof Map ? Array.from(A.options.values()) : A.options;
  if (Q.every(Z => Z._def.typeName in sQ1 && (!Z._def.checks || !Z._def.checks.length))) {
    let Z = Q.reduce((G, Y) => {
      let I = sQ1[Y._def.typeName];
      if (I && !G.includes(I)) {
        return [...G, I];
      } else {
        return G;
      }
    }, []);
    return {
      type: Z.length > 1 ? Z : Z[0]
    };
  } else if (Q.every(Z => Z._def.typeName === "ZodLiteral" && !Z.description)) {
    let Z = Q.reduce((G, Y) => {
      let I = typeof Y._def.value;
      switch (I) {
        case "string":
        case "number":
        case "boolean":
          return [...G, I];
        case "bigint":
          return [...G, "integer"];
        case "object":
          if (Y._def.value === null) {
            return [...G, "null"];
          }
        case "symbol":
        case "undefined":
        case "function":
        default:
          return G;
      }
    }, []);
    if (Z.length === Q.length) {
      let G = Z.filter((Y, I, W) => W.indexOf(Y) === I);
      return {
        type: G.length > 1 ? G : G[0],
        enum: Q.reduce((Y, I) => {
          if (Y.includes(I._def.value)) {
            return Y;
          } else {
            return [...Y, I._def.value];
          }
        }, [])
      };
    }
  } else if (Q.every(Z => Z._def.typeName === "ZodEnum")) {
    return {
      type: "string",
      enum: Q.reduce((Z, G) => [...Z, ...G._def.values.filter(Y => !Z.includes(Y))], [])
    };
  }
  return HFA(A, B);
}