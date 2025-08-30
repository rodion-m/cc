(A, B) => {
  let Q = (A.options instanceof Map ? Array.from(A.options.values()) : A.options).map((Z, G) => C9(Z._def, {
    ...B,
    currentPath: [...B.currentPath, "anyOf", `${G}`]
  })).filter(Z => !!Z && (!B.strictUnions || typeof Z === "object" && Object.keys(Z).length > 0));
  if (Q.length) {
    return {
      anyOf: Q
    };
  } else {
    return undefined;
  }
}