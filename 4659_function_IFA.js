function IFA(A, B) {
  let Q = [C9(A.left._def, {
    ...B,
    currentPath: [...B.currentPath, "allOf", "0"]
  }), C9(A.right._def, {
    ...B,
    currentPath: [...B.currentPath, "allOf", "1"]
  })].filter(Y => Y);
  let Z = B.target === "jsonSchema2019-09" ? {
    unevaluatedProperties: false
  } : undefined;
  let G = [];
  Q.forEach(Y => {
    if (YY9(Y)) {
      G.push(...Y.allOf);
      if (Y.unevaluatedProperties === undefined) {
        Z = undefined;
      }
    } else {
      let I = Y;
      if ("additionalProperties" in Y && Y.additionalProperties === false) {
        let {
          additionalProperties: W,
          ...J
        } = Y;
        I = J;
      } else {
        Z = undefined;
      }
      G.push(I);
    }
  });
  if (G.length) {
    return {
      allOf: G,
      ...Z
    };
  } else {
    return undefined;
  }
}