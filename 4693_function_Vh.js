(A, B) => {
  let Q = oXA(B);
  let Z = typeof B === "object" && B.definitions ? Object.entries(B.definitions).reduce((J, [X, F]) => ({
    ...J,
    [X]: C9(F._def, {
      ...Q,
      currentPath: [...Q.basePath, Q.definitionPath, X]
    }, true) ?? {}
  }), {}) : undefined;
  let G = typeof B === "string" ? B : B?.nameStrategy === "title" ? undefined : B?.name;
  let Y = C9(A._def, G === undefined ? Q : {
    ...Q,
    currentPath: [...Q.basePath, Q.definitionPath, G]
  }, false) ?? {};
  let I = typeof B === "object" && B.name !== undefined && B.nameStrategy === "title" ? B.name : undefined;
  if (I !== undefined) {
    Y.title = I;
  }
  let W = G === undefined ? Z ? {
    ...Y,
    [Q.definitionPath]: Z
  } : Y : {
    $ref: [...(Q.$refStrategy === "relative" ? [] : Q.basePath), Q.definitionPath, G].join("/"),
    [Q.definitionPath]: {
      ...Z,
      [G]: Y
    }
  };
  if (Q.target === "jsonSchema7") {
    W.$schema = "http://json-schema.org/draft-07/schema#";
  } else if (Q.target === "jsonSchema2019-09" || Q.target === "openAi") {
    W.$schema = "https://json-schema.org/draft/2019-09/schema#";
  }
  if (Q.target === "openAi" && ("anyOf" in W || "oneOf" in W || "allOf" in W || "type" in W && Array.isArray(W.type))) {
    console.warn("Warning: OpenAI may not support schemas with unions as roots! Try wrapping it in an object property.");
  }
  return W;
}