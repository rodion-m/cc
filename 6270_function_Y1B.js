function Y1B(A, B) {
  let Q = A.flatMap(QS6);
  return {
    tool_use_id: B,
    type: "tool_result",
    content: Q.reduce((Z, G) => {
      if (Z.length === 0) {
        return [G];
      }
      let Y = Z[Z.length - 1];
      if (Y && Y.type === "text" && G.type === "text") {
        Y.text += `
${G.text}`;
        return Z;
      }
      return [...Z, G];
    }, [])
  };
}